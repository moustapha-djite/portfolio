/* =========================================================================
   IDENTITÉ ET LIENS
   -------------------------------------------------------------------------
   C'EST LE SEUL FICHIER À MODIFIER pour mettre à jour le CV, LinkedIn,
   GitHub et l'e-mail. Une valeur laissée à null masque entièrement l'entrée.
   ========================================================================= */

export const profil = {
  nom: 'Moustapha Djite',
  role: 'Data Analyst | Power BI · SQL · Business Intelligence',
  tagline:
    'Je transforme des données opérationnelles en outils de pilotage clairs, fiables et automatisés.',
  accroche:
    'Je construis la chaîne complète : récupérer des exports imparfaits, les fiabiliser, les modéliser, puis en faire un outil que le métier utilise vraiment.',
} as const;

/* -------------------------------------------------------------------------
   LIENS

   Règle d'affichage : une valeur à `null` n'est PAS affichée du tout — ni
   libellé, ni lien inactif, ni mention « à compléter ». Un lien absent vaut
   mieux qu'un lien mort sur une page vue par un recruteur.

   Pour activer une entrée, remplacer null par l'URL réelle.
   ------------------------------------------------------------------------- */
export const liens: Record<string, string | null> = {
  email: 'mustafadjiteee@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mouhamadou-moustapha-djite-14a6a3252/',

  /* GitHub : masqué tant que le compte n'existe pas.
     Renseigner l'URL ici pour le faire apparaître partout. */
  github: null,

  /* CV : déposer le PDF dans public/cv/ puis indiquer '/cv/mon-cv.pdf'.
     Tant que la valeur est null, le bouton « Télécharger mon CV » n'est pas
     affiché — aucun téléchargement obsolète possible. */
  cv: '/cv/CV_Moustapha_Djite.pdf',

  /* Volontairement absent du site public : le téléphone. Il a sa place sur
     le CV, pas sur une page indexable. */
};

/* Les métadonnées SEO (titre, description, URL) ne vivent PAS ici : elles sont
   dans src/data/routes.meta.json, lu à la fois par le hook useMeta et par le
   script de prerender. Un seul endroit, aucune divergence possible. */


export const competences = [
  {
    titre: 'Préparation des données',
    items: ['Power Query / M', 'Consolidation multi-fichiers', 'Nettoyage et normalisation', 'Contrôles qualité'],
  },
  {
    titre: 'Modélisation & analyse',
    items: ['Modélisation en étoile', 'DAX', 'Définition de KPI', 'Analyse de rentabilité'],
  },
  {
    titre: 'Restitution',
    items: ['Power BI Desktop', 'Conception de dashboards', 'Tooltips et navigation', 'Excel'],
  },
] as const;
