# Portfolio — Moustapha Djite

Site portfolio Data / Business Intelligence. Quatre pages, un case study
principal (Nolvéa Distribution), aucun backend.

**Stack** — React 18 · TypeScript · Vite · React Router. CSS écrit à la main,
aucune librairie d'UI ni d'animation.

---

## Démarrer

```bash
npm install
npm run dev          # http://localhost:5173
```

Autres commandes :

```bash
npm run build        # compile dans dist/, prerend les métadonnées, génère 404.html et sitemap.xml
npm run preview      # sert dist/ localement pour vérifier avant déploiement
npm run typecheck    # TypeScript seul, sans build
npm run verify       # audit statique du projet (82 contrôles)
```

---

## Ce qu'il faut modifier en premier

### 1. CV, LinkedIn, GitHub, e-mail

**Un seul fichier : `src/data/site.ts`.**

```ts
export const liens: Record<string, string | null> = {
  email: null,      // 'moustapha@exemple.fr'
  linkedin: null,   // 'https://www.linkedin.com/in/…'
  github: null,     // 'https://github.com/…'
  cv: null,         // '/cv/mon-cv.pdf'
};
```

Tant qu'une valeur vaut `null`, le site affiche « à renseigner » ou désactive
le bouton — jamais un lien mort.

Pour le CV : déposer le PDF dans `public/cv/`, puis indiquer le chemin
`'/cv/nom-du-fichier.pdf'`.

### 2. URL de production

L'URL est détectée automatiquement, dans cet ordre :

1. `SITE_URL` — variable d'environnement, prioritaire ;
2. `URL` puis `DEPLOY_PRIME_URL` — fournies par Netlify sans configuration ;
3. `VERCEL_URL` — fournie par Vercel ;
4. `urlParDefaut` dans `src/data/routes.meta.json`.

**Garde-fou :** si aucune URL fiable n'est trouvée, ou si la valeur est restée
sur `example.com`, le script n'écrit **ni** `canonical` **ni** `og:url`, garde
`og:image` en chemin relatif et n'émet pas de `sitemap.xml`. Une balise
canonique pointant vers un domaine que l'on ne possède pas est plus dangereuse
qu'une balise absente : elle peut faire désindexer la page. Le build affiche un
avertissement explicite dans ce cas.

**Attention au déploiement manuel.** Les variables `URL` et `DEPLOY_PRIME_URL`
n'existent que lorsque **Netlify exécute lui-même le build** (dépôt Git
connecté). Si vous construisez sur votre poste puis téléversez le dossier
`dist`, elles sont absentes et le script retombe sur `urlParDefaut`.

Deux façons de faire, au choix :

```powershell
# Build local : définir l'URL avant de construire
$env:SITE_URL="https://moustapha-djite.netlify.app"
npm run build
```

ou simplement laisser `urlParDefaut` renseigné dans
`src/data/routes.meta.json` — c'est déjà le cas.

Le jour où le dépôt Git sera connecté à Netlify, la détection devient
automatique et il n'y aura plus rien à faire.

Note : côté navigateur, `useMeta` n'utilise aucune valeur de configuration —
il lit `window.location.origin`. Les balises posées après hydratation portent
donc toujours le domaine réel, quel que soit l'hébergeur.

### 2 bis. Captures du case study

Les sept captures vivent dans `public/assets/nolvea/`, chacune en PNG et en
WebP. Pour en remplacer une, écraser les deux fichiers en conservant le nom.

La capture du modèle est pilotée par `modele.capture` dans
`src/data/nolvea.ts` : la valeur `'data-model'` l'affiche, `null` masque la
figure sans casser la section.

### 3. Texte de la page « À propos »

`src/pages/APropos.tsx`, tableau `paragraphes` en haut du fichier.

---

## Où se trouve quoi

```
public/
  assets/nolvea/        Captures du dashboard (PNG + WebP)
  cv/                   Déposer le CV ici
  favicon.svg
  robots.txt
  _redirects            Réécriture SPA pour Netlify
src/
  data/
    site.ts             Identité, liens, compétences   ← à éditer
    nolvea.ts           TOUT le contenu du case study  ← à éditer
  components/
    Layout.tsx          En-tête, pied de page, primitives
    Contenu.tsx         Figure, visionneuse, stats, diagrammes
  hooks/
    useMeta.ts          Title, description, Open Graph par route
    useReveal.ts        Apparition au défilement
    useScrollHaut.ts    Remontée à chaque changement de page
  pages/                Accueil, Nolvea, APropos, Contact, Introuvable
  styles/
    tokens.css          Palette, typographie, espacements
    base.css            Reset, conteneurs, accessibilité
    components.css      Tous les composants
```

**Le contenu est séparé du code.** Corriger une phrase ou un chiffre du case
study se fait dans `src/data/nolvea.ts`, sans toucher au JSX.

---

## Ajouter un deuxième projet

1. **Captures** — créer `public/assets/<projet>/` et y déposer les images.
   Générer une version WebP à côté de chaque PNG (le composant `Figure` sert
   le WebP en priorité et retombe sur le PNG).

2. **Contenu** — dupliquer `src/data/nolvea.ts` en
   `src/data/<projet>.ts` et remplacer le contenu.

3. **Page** — dupliquer `src/pages/Nolvea.tsx` en `src/pages/<Projet>.tsx`,
   changer l'import de données et l'appel à `useMeta`.

4. **Route** — dans `src/App.tsx` :

   ```tsx
   <Route path="/projects/<projet>" element={<Projet />} />
   ```

5. **Carte d'accueil** — dans `src/pages/Accueil.tsx`, la carte projet est un
   bloc `<article className="projet">`. La dupliquer et brancher les nouvelles
   données. Le style est déjà prévu pour plusieurs cartes empilées.

Le composant `Figure` attend un nom de fichier sans extension et cherche dans
`/assets/nolvea/`. Pour un autre dossier, ajouter une prop `dossier` :
c'est la seule ligne à généraliser le jour venu.

---

## Déploiement

Le site est entièrement statique. `npm run build` produit `dist/`.

### Vercel

Importer le dépôt. Vercel détecte Vite automatiquement.
`vercel.json` est déjà présent et réécrit toutes les routes vers `index.html`,
ce qui évite un 404 sur `/projects/nolvea` au rechargement.

### Netlify

- Build command : `npm run build`
- Publish directory : `dist`

`public/_redirects` gère déjà la réécriture SPA.

### GitHub Pages

Une étape supplémentaire est nécessaire si le site n'est pas à la racine du
domaine. Dans `vite.config.ts` :

```ts
base: '/nom-du-depot/',
```

Puis publier le contenu de `dist/`. Le script de build copie `index.html` en
`404.html` : GitHub Pages sert ce fichier en conservant l'URL, le routeur
reprend la main et les routes profondes fonctionnent au rechargement.

---

## SEO : ce qui fonctionne sans JavaScript

Le site est une application monopage : le titre et les balises Open Graph
posés par React n'existent qu'**après** l'exécution du JavaScript. Or LinkedIn,
Slack, Facebook et X lisent le HTML brut et n'exécutent pas JS. Une page
partagée aurait donc affiché le titre de la page d'accueil, quelle que soit la
route.

`scripts/seo-routes.mjs` règle ce point au moment du build : il écrit un
`index.html` statique par route, dont le `<head>` porte déjà le bon titre, la
bonne description, les balises Open Graph et l'URL canonique. Le `<body>`
reste la coquille SPA — l'expérience utilisateur est identique.

```
dist/index.html                     → /
dist/projects/nolvea/index.html     → /projects/nolvea
dist/about/index.html               → /about
dist/contact/index.html             → /contact
dist/404.html                       → fallback SPA
dist/sitemap.xml
```

Vercel, Netlify et GitHub Pages servent un fichier statique en priorité sur
une règle de réécriture : ces fichiers sont donc bien atteints.

**La limite à connaître :** le corps de page reste vide dans le HTML brut. Les
métadonnées sociales sont correctes, et Google exécute JavaScript pour indexer
le contenu — avec un délai. Si un référencement naturel plus poussé devenait
un objectif, il faudrait un vrai rendu serveur (Astro ou Next.js). Pour un
portfolio dont le trafic vient de candidatures et de LinkedIn, le prerender
des métadonnées est le bon niveau d'effort.

Les textes SEO vivent dans `src/data/routes.meta.json`, lu à la fois par le
script de build et par le hook `useMeta`. Il n'y a donc qu'un seul endroit à
modifier.

---

## npm run verify

`scripts/verify.mjs` rejoue 82 contrôles statiques : couleurs toutes issues des
design tokens, variables CSS déclarées, assets présents en PNG et WebP, `alt`
sur chaque capture, absence d'imbrication `<p>` invalide, ancres du sommaire
résolues, chiffres du case study conformes au brief, absence de revendication
« YTD » ou « SQL », longueurs des titres et descriptions SEO, présence des
fichiers de build.

Il vérifie aussi qu'aucune occurrence de `example.com` ne subsiste dans les
sources ni dans `dist`, que les liens non renseignés ne produisent aucun lien
inactif, et que la visionneuse conserve ses deux états.

Le script sort avec un code non nul en cas d'échec : il peut être branché sur
une CI. Il ne remplace pas un test visuel — lancer `npm run dev` reste
nécessaire pour juger le rendu.

---

## Accessibilité et performance

Ce qui est en place :

- HTML sémantique, titres hiérarchisés, lien d'évitement vers le contenu
- Navigation clavier complète, focus visible non supprimé
- `alt` descriptifs sur toutes les captures
- Visionneuse fermable à la touche `Échap`, focus restauré à la fermeture
- `prefers-reduced-motion` respecté (animations neutralisées)
- Images en WebP avec repli PNG, chargement différé hors première capture
- Aucune police auto-hébergée à charger avant le premier rendu : `display=swap`

Sur mobile, les captures du dashboard sont trop larges pour rester lisibles
réduites. Le parti pris est de garder l'aperçu entier et de renvoyer la lecture
détaillée vers la visionneuse, où l'image reprend une taille exploitable et se
fait défiler.

La visionneuse a deux états. À l'ouverture, l'image entière tient dans le
viewport grâce à `object-fit: contain`, quel que soit son format. Un bouton
« Taille réelle » la passe ensuite en dimensions natives, le conteneur devient
défilant et le défilement est recentré automatiquement. Le bouton n'apparaît
que si l'agrandissement apporte quelque chose, c'est-à-dire si l'image ajustée
est plus petite que sa taille réelle : les vignettes de tooltips ne
l'affichent donc pas.

Détail d'implémentation qui a son importance dans l'état agrandi : le centrage
se fait par `margin: auto` et non par `align-items: center`. Avec le centrage
flex, un enfant plus large que son conteneur déborde des deux côtés et le bord
gauche devient inatteignable au défilement. La barre d'actions est en
`position: fixed` : le bouton de fermeture reste atteignable en toute
circonstance.

---

## Règle de contenu

Chaque chiffre affiché sur le case study relève de l'une de deux catégories,
et le site l'indique :

- **Donnée mesurée** — relevée dans le jeu de données du projet.
- **Paramètre du scénario** — valeur définie par le cahier des charges fictif,
  notamment les durées « ≈ 11 h » et « ≈ 15 min ».

Nolvéa Distribution est une entreprise fictive. La mention figure près du hero
du case study et dans le pied de page de toutes les pages. Ne pas la retirer :
un lecteur qui découvre seul que le client n'existe pas doutera du reste.
