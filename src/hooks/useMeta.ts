import { useEffect } from 'react'
import metaRoutes from '../data/routes.meta.json'

/**
 * Renseigne title, description et Open Graph pour la route courante.
 *
 * À noter : ces balises sont posées APRÈS l'exécution de JavaScript. Elles
 * servent l'utilisateur et Google, mais pas les crawlers sociaux qui lisent
 * le HTML brut. C'est scripts/seo-routes.mjs qui règle ce cas en écrivant un
 * index.html statique par route au moment du build. Les deux lisent la même
 * source : src/data/routes.meta.json.
 */
export function useMeta(titre: string, description: string, image?: string) {
  useEffect(() => {
    document.title = titre

    /* L'origine reelle du navigateur, jamais une valeur de configuration.
       Le site fonctionne donc sur n'importe quel domaine sans reglage, et
       aucune URL de repli ne peut se retrouver dans une balise canonique. */
    const racine = window.location.origin
    const visuel = image ?? (metaRoutes.imageParDefaut as string)
    const absolue = visuel.startsWith('http') ? visuel : racine + visuel

    const poser = (selecteur: string, attribut: string, cle: string, valeur: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selecteur)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attribut, cle)
        document.head.appendChild(el)
      }
      el.setAttribute('content', valeur)
    }

    poser('meta[name="description"]', 'name', 'description', description)
    poser('meta[property="og:title"]', 'property', 'og:title', titre)
    poser('meta[property="og:description"]', 'property', 'og:description', description)
    poser('meta[property="og:image"]', 'property', 'og:image', absolue)
    poser('meta[property="og:type"]', 'property', 'og:type', 'website')
    poser('meta[property="og:url"]', 'property', 'og:url', racine + window.location.pathname)
    poser('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    poser('meta[name="twitter:title"]', 'name', 'twitter:title', titre)
    poser('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    poser('meta[name="twitter:image"]', 'name', 'twitter:image', absolue)

    let canonique = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonique) {
      canonique = document.createElement('link')
      canonique.rel = 'canonical'
      document.head.appendChild(canonique)
    }
    canonique.href = racine + window.location.pathname
  }, [titre, description, image])
}

/**
 * Métadonnées d'une route, lues dans src/data/routes.meta.json.
 * Les pages passent par ce helper : le texte n'existe donc qu'à un seul
 * endroit, partagé avec le prerender de build.
 */
export function metaDe(chemin: string): [string, string, string] {
  const r = metaRoutes.routes.find((x) => x.chemin === chemin)
  if (!r) throw new Error(`Route inconnue dans routes.meta.json : ${chemin}`)
  return [r.titre, r.description, r.image ?? (metaRoutes.imageParDefaut as string)]
}
