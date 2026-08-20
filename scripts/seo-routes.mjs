/* =========================================================================
   Prerender des metadonnees, sans navigateur ni dependance.

   Le probleme : LinkedIn, Slack, Facebook et X lisent le <head> du HTML brut
   et n'executent pas JavaScript. Un titre pose par React apres l'hydratation
   arrive trop tard pour eux.

   La solution retenue : pour chaque route, ecrire un index.html statique dont
   le <head> porte deja les bonnes balises. Le <body> reste la coquille SPA,
   donc l'experience utilisateur est inchangee. Aucun rendu React cote serveur
   n'est necessaire : ce sont les metadonnees, pas le corps de page, que les
   crawlers sociaux reclament.

   Vercel, Netlify et GitHub Pages servent un fichier statique en priorite sur
   une regle de reecriture : /projects/nolvea/index.html est donc bien servi.
   ========================================================================= */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'

const DIST = 'dist'
const meta = JSON.parse(readFileSync('src/data/routes.meta.json', 'utf-8'))
const base = JSON.parse(readFileSync('package.json', 'utf-8'))

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/index.html introuvable : lancer vite build avant ce script.')
  process.exit(1)
}

const gabarit = readFileSync(join(DIST, 'index.html'), 'utf-8')

/* ---------------------------------------------------------------------------
   URL du site. Detectee automatiquement pour ne dependre d'aucune action
   manuelle a l'heure du deploiement :
     SITE_URL          defini a la main, prioritaire
     URL               fourni par Netlify sur la branche de production
     DEPLOY_PRIME_URL  fourni par Netlify sur une previsualisation
     VERCEL_URL        fourni par Vercel, sans protocole
     urlParDefaut      valeur du fichier de configuration
   --------------------------------------------------------------------------- */
function detecterUrl() {
  const brut =
    process.env.SITE_URL ||
    process.env.URL ||
    process.env.DEPLOY_PRIME_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    meta.urlParDefaut ||
    ''
  return brut.replace(/\/$/, '')
}

const site = detecterUrl()

/* Une URL restee sur le domaine d'exemple est pire qu'une URL absente :
   une balise canonique pointant vers un domaine que l'on ne possede pas peut
   faire desindexer la page, et l'apercu de partage ne trouve aucune image.
   Dans ce cas on ecrit des chemins relatifs pour og:image et on n'ecrit ni
   canonical ni og:url. */
const urlFiable = site !== '' && !/example\.com$/.test(site)
if (!urlFiable) {
  console.warn(
    '\n  ATTENTION : aucune URL de site fiable detectee.\n' +
      "  canonical et og:url ne seront PAS ecrits, et og:image restera relatif.\n" +
      '  Definir SITE_URL, ou renseigner urlParDefaut dans src/data/routes.meta.json.\n',
  )
}

const echapper = (t) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Remplace la valeur d'une balise meta existante, ou l'ajoute si absente. */
function poserMeta(html, attribut, cle, valeur) {
  const motif = new RegExp(`(<meta\\s+${attribut}="${cle}"\\s+content=")[^"]*(")`, 'i')
  if (motif.test(html)) return html.replace(motif, `$1${echapper(valeur)}$2`)
  return html.replace(
    '</head>',
    `    <meta ${attribut}="${cle}" content="${echapper(valeur)}" />\n  </head>`,
  )
}

let ecrits = 0
for (const route of meta.routes) {
  let html = gabarit

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${echapper(route.titre)}</title>`)
  html = poserMeta(html, 'name', 'description', route.description)
  html = poserMeta(html, 'property', 'og:title', route.titre)
  html = poserMeta(html, 'property', 'og:description', route.description)
  const visuel = route.image || meta.imageParDefaut
  html = poserMeta(html, 'property', 'og:image', urlFiable ? site + visuel : visuel)
  if (urlFiable) html = poserMeta(html, 'property', 'og:url', site + route.chemin)
  html = poserMeta(html, 'property', 'og:type', 'website')
  html = poserMeta(html, 'name', 'twitter:card', 'summary_large_image')
  html = poserMeta(html, 'name', 'twitter:title', route.titre)
  html = poserMeta(html, 'name', 'twitter:description', route.description)
  html = poserMeta(html, 'name', 'twitter:image', urlFiable ? site + visuel : visuel)

  // Canonique : evite que la meme page soit indexee sous plusieurs adresses.
  // Ecrite uniquement si l'URL du site est fiable (voir plus haut).
  if (urlFiable) {
    if (/<link\s+rel="canonical"/i.test(html)) {
      html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${site + route.chemin}$2`)
    } else {
      html = html.replace('</head>', `    <link rel="canonical" href="${site + route.chemin}" />\n  </head>`)
    }
  }

  const cible =
    route.chemin === '/' ? join(DIST, 'index.html') : join(DIST, route.chemin, 'index.html')
  mkdirSync(dirname(cible), { recursive: true })
  writeFileSync(cible, html, 'utf-8')
  ecrits++
}

// Fallback SPA : 404.html reprend la page d'accueil. GitHub Pages le sert en
// conservant l'URL, le routeur React reprend alors la main.
writeFileSync(join(DIST, '404.html'), readFileSync(join(DIST, 'index.html'), 'utf-8'))

// Plan de site, utile a l'indexation.
const sitemap = !urlFiable
  ? null
  : `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  meta.routes
    .map((r) => `  <url>\n    <loc>${site + r.chemin}</loc>\n  </url>`)
    .join('\n') +
    `\n</urlset>\n`
if (sitemap) writeFileSync(join(DIST, 'sitemap.xml'), sitemap)

console.log(
  `SEO : ${ecrits} route(s) prerendues, 404.html genere` +
    (sitemap ? ', sitemap.xml genere' : ', sitemap.xml ignore (URL non fiable)') +
    (urlFiable ? ` — base ${site}` : ' — canonical et og:url omis') +
    `. [${base.name}]`,
)
