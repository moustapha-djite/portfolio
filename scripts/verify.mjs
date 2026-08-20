/* =========================================================================
   npm run verify — audit statique du projet.

   Ne remplace pas un test visuel dans un navigateur : ce script vérifie ce
   qui est vérifiable sans rendu. Il échoue avec un code de sortie non nul,
   ce qui permet de le brancher sur une CI si besoin.
   ========================================================================= */

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

/** Retire commentaires de bloc et de ligne : un contrôle sur du texte rendu
    ne doit pas se déclencher sur une explication en commentaire. */
const sansCommentaires = (t) =>
  t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')

const ok = []
const ko = []
const ck = (cond, libelle, detail = '') => {
  if (cond) ok.push(libelle)
  else ko.push(libelle + (detail ? `  →  ${detail}` : ''))
}

/* ---------------------------------------------------------- lecture des fichiers */

function parcourir(dossier, exts) {
  const sortie = []
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom)
    if (statSync(chemin).isDirectory()) sortie.push(...parcourir(chemin, exts))
    else if (exts.includes(extname(nom))) sortie.push(chemin)
  }
  return sortie
}

const fichiersSrc = parcourir('src', ['.tsx', '.ts'])
const sources = Object.fromEntries(
  fichiersSrc.map((f) => [f.replaceAll('\\', '/'), readFileSync(f, 'utf-8')])
)
const blob = Object.values(sources).join('\n')

const fichiersCss = parcourir('src/styles', ['.css'])
const css = Object.fromEntries(fichiersCss.map((f) => [f, readFileSync(f, 'utf-8')]))
const cssTout = Object.values(css).join('\n')
const cssHorsTokens = fichiersCss
  .filter((f) => !f.endsWith('tokens.css'))
  .map((f) => css[f])
  .join('\n')

const nolvea = readFileSync('src/data/nolvea.ts', 'utf-8')
const site = readFileSync('src/data/site.ts', 'utf-8')
const routes = JSON.parse(readFileSync('src/data/routes.meta.json', 'utf-8'))

/* ------------------------------------------------------------------ 1. Palette */

const enDurCss = cssHorsTokens.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(\s*\d/g) || []
ck(
  enDurCss.length === 0,
  'Aucune couleur codée en dur hors de tokens.css',
  [...new Set(enDurCss)].join(', '),
)

const enDurJsx = blob.match(/#[0-9a-fA-F]{6}\b|rgba?\(\s*\d/g) || []
ck(
  enDurJsx.length === 0,
  'Aucune couleur codée en dur dans le JSX',
  [...new Set(enDurJsx)].join(', '),
)

const variables = [...cssTout.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)].map((m) => m[1])
const declarees = new Set([...cssTout.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map((m) => m[1]))
const varJsx = [...blob.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)].map((m) => m[1])
const orphelines = [...new Set([...variables, ...varJsx])].filter((v) => !declarees.has(v))
ck(orphelines.length === 0, 'Toutes les variables CSS utilisées sont déclarées', orphelines.join(', '))

/* ------------------------------------------------------------------ 2. Assets */

const refs = new Set()
for (const m of blob.matchAll(/\/assets\/nolvea\/([\w-]+)\.(?:png|webp)/g)) refs.add(m[1])
for (const m of nolvea.matchAll(/image: '([\w-]+)'/g)) refs.add(m[1])
for (const m of nolvea.matchAll(/capture: '([\w-]+)'/g)) refs.add(m[1])
for (const nom of [...refs].sort()) {
  for (const ext of ['png', 'webp']) {
    ck(existsSync(`public/assets/nolvea/${nom}.${ext}`), `Asset présent : ${nom}.${ext}`)
  }
}

/* ----------------------------------------------------------- 3. Accessibilité */

const figures = blob.match(/<Figure\b[^>]*?\/>/gs) || []
ck(figures.length > 0, 'Des captures sont affichées')
ck(
  figures.every((f) => /\balt=/.test(f)),
  'Chaque <Figure> porte un alt',
)
ck(/className="saut-contenu"/.test(blob), 'Lien d’évitement vers le contenu présent')
ck(/:focus-visible/.test(cssTout), 'Style de focus visible défini')
ck(/prefers-reduced-motion/.test(cssTout), 'prefers-reduced-motion pris en compte')
ck(!/outline:\s*none/.test(cssTout), 'Aucun outline supprimé globalement')

/* ------------------------------------------------------------------- 4. HTML */

for (const [f, s] of Object.entries(sources)) {
  ck(!/<p[^>]*>\s*<(Avertissement|p)\b/.test(s), `Pas de <p> imbriqué dans <p> : ${f}`)
}
ck(!/href="#"/.test(blob), 'Aucun lien href="#" mort')

/* ---------------------------------------------------------------- 5. Ancres */

const pageNolvea = sources['src/pages/Nolvea.tsx'] || ''
const ancres = [...nolvea.matchAll(/\{ id: '([\w-]+)'/g)].map((m) => m[1])
const ids = new Set([...pageNolvea.matchAll(/id="([\w-]+)"/g)].map((m) => m[1]))
for (const a of ancres) ck(ids.has(a), `Ancre du sommaire résolue : #${a}`)
ck(/scroll-margin-top/.test(cssTout), 'scroll-margin-top défini (en-tête collant)')

/* ------------------------------------------------- 6. Conformité du contenu */

const chiffres = [
  '16,45 M€', '4,60 M€', '27,9 %', '99,4 %', '1 380 €', '-92,5 k€', '+26,5 %',
  '37 864', '37 879', '7 513 €', '1 966', '111,5 %', '82,5 %', '2,67 M€', '92,8 %',
]
for (const c of chiffres) {
  ck(nolvea.includes(c) || pageNolvea.includes(c), `Chiffre conforme au brief : ${c}`)
}

for (const interdit of ['YTD', 'SQL']) {
  const trouve = nolvea.match(new RegExp(`\\b${interdit}\\b`, 'g')) || []
  ck(trouve.length === 0, `Aucune revendication « ${interdit} » dans le case study`)
}
ck(/fictiv/i.test(nolvea), 'Mention du caractère fictif présente dans le case study')
ck(/fictive/i.test(sources['src/components/Layout.tsx'] || ''), 'Mention du caractère fictif dans le pied de page')
ck(
  /source: 'scenario'/.test(nolvea),
  'Les paramètres du scénario sont marqués comme tels',
)

/* --------------------------------------------------------------- 7. SEO */

ck(routes.routes.length === 4, 'Quatre routes déclarées pour le prerender')
ck(existsSync('scripts/seo-routes.mjs'), 'Script de prerender des métadonnées présent')
for (const r of routes.routes) {
  ck(!!r.titre && r.titre.length < 70, `Titre SEO de longueur correcte : ${r.chemin}`)
  ck(!!r.description && r.description.length > 60 && r.description.length <= 165,
     `Description SEO de longueur correcte : ${r.chemin}`)
}
ck(existsSync('public/robots.txt'), 'robots.txt présent')

/* ---------------------------------------------------- 8. Liens configurables */

ck(/export const liens/.test(site), 'Les liens sont centralisés dans src/data/site.ts')
ck(existsSync('public/_redirects') && existsSync('vercel.json'),
   'Configurations de réécriture Netlify et Vercel présentes')

/* ------------------------------------------- 8 bis. Aucune URL de repli fausse */

const sourcesEtConf = sansCommentaires(blob) + readFileSync('src/data/routes.meta.json', 'utf-8')
ck(!/example\.com/.test(sourcesEtConf), 'Aucune occurrence de example.com dans les sources')
ck(!/window\.location\.origin/.test(sourcesEtConf) === false,
   'La canonique côté client utilise l’origine réelle du navigateur')

/* Un lien à null ne doit jamais produire un lien inactif ou une mention
   « à compléter » : les listes sont filtrées avant rendu. */
const layout = sources['src/components/Layout.tsx'] || ''
const contact = sources['src/pages/Contact.tsx'] || ''
ck(/\.filter\(\(e\) => e\.href\)/.test(layout), 'Pied de page : liens absents filtrés')
ck(/\.filter\(\(e\) => e\.href\)/.test(contact), 'Page contact : liens absents filtrés')
ck(!/à compléter/.test(sansCommentaires(layout + contact)), 'Aucune mention « à compléter » rendue')
ck(!/à renseigner/.test(sansCommentaires(contact)), 'Aucune mention « à renseigner » rendue')
ck(/if \(!liens\.cv\) return null/.test(layout), 'Bouton CV masqué tant que l’URL est absente')

/* ---------------------------------------------------- 8 ter. Visionneuse */

const contenu = sources['src/components/Contenu.tsx'] || ''
ck(/visionneuse--agrandie/.test(contenu) && /visionneuse--agrandie/.test(cssTout),
   'Visionneuse : état ajusté et état taille réelle')
ck(/object-fit: contain/.test(cssTout), 'Visionneuse : image ajustée par object-fit: contain')
ck(/margin: auto/.test(cssTout), 'Visionneuse : centrage par margin auto (débordement atteignable)')
ck(/\.visionneuse__actions\s*\{[^}]*position: fixed/.test(cssTout),
   'Visionneuse : actions en position fixe, fermeture toujours atteignable')

/* ------------------------------------------------------------- 9. Build */

if (existsSync('dist')) {
  ck(existsSync('dist/index.html'), 'dist/index.html généré')
  ck(existsSync('dist/404.html'), 'dist/404.html (fallback SPA) généré')
  ck(existsSync('dist/projects/nolvea/index.html'), 'Route /projects/nolvea prerendue')
  ck(existsSync('dist/sitemap.xml'), 'sitemap.xml généré')
  if (existsSync('dist/projects/nolvea/index.html')) {
    const h = readFileSync('dist/projects/nolvea/index.html', 'utf-8')
    ck(/<title>NOLV/.test(h), 'Le HTML statique porte le titre de la page projet')
    ck(/og:title" content="NOLV/.test(h), 'Le HTML statique porte og:title')
    ck(/rel="canonical"/.test(h), 'Le HTML statique porte une URL canonique')
  }

  // Aucune URL de repli ne doit subsister dans les fichiers livres.
  const fichiersDist = parcourir('dist', ['.html', '.js', '.css', '.xml', '.json'])
  const pollues = fichiersDist.filter((f) => readFileSync(f, 'utf-8').includes('example.com'))
  ck(pollues.length === 0, 'Aucune occurrence de example.com dans dist', pollues.join(', '))
} else {
  ok.push('Build non vérifié (dist absent) — lancer npm run build puis npm run verify')
}

/* ------------------------------------------------------------------ Bilan */

console.log(`\n${ok.length} contrôle(s) OK`)
if (ko.length) {
  console.log('')
  for (const k of ko) console.log('  ÉCHEC : ' + k)
}
console.log(`${ko.length} échec(s)\n`)
process.exit(ko.length ? 1 : 0)
