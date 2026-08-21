/* =========================================================================
   ÉTUDE DE CAS — NOLVÉA DISTRIBUTION
   -------------------------------------------------------------------------
   Tout le texte et tous les chiffres de la page /projects/nolvea sont ici.
   Règle : chaque chiffre est soit une donnée mesurée dans le jeu de données,
   soit un paramètre du scénario fictif. Le champ `source` porte cette
   distinction et le site l'affiche.
   ========================================================================= */

export type Source = 'mesure' | 'scenario';

export interface Stat {
  valeur: string;
  legende: string;
  source?: Source;
}

export const meta = {
  nom: 'Nolvéa Distribution',
  titre: "Du reporting Excel manuel à un outil de pilotage commercial automatisé",
  resume:
    "Conception de bout en bout d'une solution Power BI : absorption de deux formats d'export ERP, fiabilisation des données, modèle analytique et dashboard interactif couvrant performance commerciale, clients, produits et rentabilité.",
  resumeCourt:
    "Transformation d'un processus mensuel de consolidation et de contrôle en une chaîne Power Query / Power BI capable d'absorber deux formats ERP, fiabiliser les données et rendre l'analyse commerciale interactive.",
  mentionFictif:
    "Projet portfolio — entreprise et données entièrement fictives, conçues pour reproduire un contexte réaliste de reporting commercial B2B.",
  etiquettes: ['Power BI', 'Power Query', 'DAX', 'Data Quality'],
} as const;

export const statsHeros: Stat[] = [
  { valeur: '12', legende: 'fichiers mensuels consolidés', source: 'mesure' },
  { valeur: '2', legende: 'formats ERP harmonisés', source: 'mesure' },
  { valeur: '37 864', legende: 'lignes fiabilisées', source: 'mesure' },
  { valeur: '≈11 h → ≈15 min', legende: 'préparation mensuelle', source: 'scenario' },
];

/* ------------------------------------------------------------------ Problème */

export const probleme = {
  titre: 'Un reporting commercial encore largement manuel',
  paragraphes: [
    "Le scénario reproduit un suivi de performance commerciale construit dans un classeur Excel maintenu à la main. Chaque mois, il faut extraire les ventes, retravailler l'export, le coller à la suite des mois précédents, entretenir les formules de recherche, mettre à jour les tableaux de synthèse et les graphiques, puis diffuser le document.",
    "Le problème n'était donc pas de produire de meilleurs graphiques. Il fallait d'abord fiabiliser le processus qui fabriquait les chiffres utilisés pour piloter l'activité.",
  ],
  points: [
    {
      titre: 'Un temps de préparation important',
      texte:
        "Le scénario évalue le processus initial à environ 11 heures par mois, réparties entre mise en forme, consolidation, enrichissement, calculs et diffusion.",
    },
    {
      titre: 'Des données à contrôler',
      texte:
        "Libellés de canaux non homogènes, clés client comportant des espaces ou une casse variable, remises vides, lignes dupliquées entre exports.",
    },
    {
      titre: 'Un reporting rigide',
      texte:
        "Toute question sortant des tableaux existants demandait une manipulation manuelle : impossible d'explorer rapidement une contre-performance par commercial, client ou produit.",
    },
  ],
  anomalies: [
    { valeur: '8', legende: 'libellés de canal pour 3 canaux réels', source: 'mesure' as Source },
    { valeur: '7 512,54 €', legende: 'de doublons dans le CA avant contrôle', source: 'mesure' as Source },
    { valeur: '≈11 h', legende: 'de préparation mensuelle dans le scénario', source: 'scenario' as Source },
  ],
};

export const avantApres = {
  avant: {
    titre: 'Avant',
    items: [
      'Reporting Excel maintenu à la main',
      'Copier-coller des exports mensuels',
      "Transformations ERP reprises chaque mois",
      '8 libellés pour 3 canaux réels',
      'Doublons et clés non normalisées',
      'Reporting statique, peu explorable',
    ],
    duree: '≈ 11 h / mois',
  },
  apres: {
    titre: 'Après',
    items: [
      'Dépôt du nouveau fichier dans le dossier',
      'Power Query absorbe les deux formats ERP',
      'Consolidation des 12 fichiers automatisée',
      'Contrôles qualité intégrés au modèle',
      'Modèle analytique et mesures DAX',
      'Dashboard interactif en 4 pages',
    ],
    duree: '≈ 15 min / mois',
  },
  workflow: ['Déposer le fichier', 'Actualiser', 'Diffuser'],
  note:
    "Les durées sont les paramètres du scénario défini dans le cahier des charges du projet, pas une mesure relevée chez une entreprise cliente.",
};

/* -------------------------------------------------------- Rupture de format */

export const ruptureErp = {
  titre: "La difficulté technique centrale : un changement d'ERP en cours d'année",
  texte:
    "Les six premiers exports proviennent de GESCOM, les six suivants de SAGE X3. La structure change réellement : colonnes renommées, colonne supplémentaire, dates exportées en texte. Sur les trois derniers mois, deux colonnes numériques passent également en texte à virgule décimale. La requête devait absorber les deux structures sans être réécrite chaque mois — c'est une exigence explicite du cahier des charges.",
  correspondances: [
    { gescom: 'ChiffreAffaires', sage: 'CA_Net' },
    { gescom: 'Cout', sage: 'CoutAchat' },
    { gescom: '—', sage: 'CodeEntrepot (ajoutée)' },
    { gescom: 'DateCommande (date Excel)', sage: 'DateCommande (texte JJ/MM/AAAA)' },
    { gescom: 'PrixUnitaire (nombre)', sage: 'PrixUnitaire (texte, virgule) — oct. à déc.' },
    { gescom: 'Remise (nombre)', sage: 'Remise (texte, virgule) — oct. à déc.' },
  ],
};

/* ------------------------------------------------------------ Qualité / ETL */

export const qualite = {
  titre: 'Fiabiliser avant de mesurer',
  texte:
    "La chaîne de préparation applique une séquence de traitements dont l'ordre a son importance : le dédoublonnage n'intervient qu'après la normalisation des clés et la suppression des colonnes redondantes.",
  traitements: [
    'Harmonisation des deux structures ERP',
    'Conversion explicite des dates',
    'Conversion des décimaux exportés en texte',
    'Nettoyage des clés client, produit et commercial',
    'Remplacement des remises vides par zéro',
    'Normalisation des libellés de canal',
    'Suppression de la région redondante',
    'Consolidation des 12 fichiers',
    'Dédoublonnage par TransactionID',
    'Conservation des avoirs dans les agrégats',
  ],
  chiffres: [
    { valeur: '37 879 → 37 864', legende: 'lignes brutes puis après dédoublonnage', source: 'mesure' as Source },
    { valeur: '7 512,54 €', legende: '16 458 774,21 € brut contre 16 451 261,67 € après contrôle', source: 'mesure' as Source },
    { valeur: '1 966', legende: 'lignes (5,2 %) qui ne se rattacheraient pas sans nettoyage des clés', source: 'mesure' as Source },
  ],
};

export const pipeline = [
  { nom: '12 exports mensuels', detail: 'GESCOM et SAGE X3' },
  { nom: 'Power Query', detail: 'Lecture et consolidation' },
  { nom: 'Harmonisation', detail: 'Structures alignées' },
  { nom: 'Contrôles qualité', detail: 'Doublons, clés, valeurs' },
  { nom: 'Modèle analytique', detail: 'Faits et dimensions' },
  { nom: 'Mesures DAX', detail: 'Couche d’indicateurs' },
  { nom: 'Dashboard Power BI', detail: '4 pages métier' },
];

export const modele = {
  titre: 'Un modèle analytique structuré',
  texte:
    "Le modèle sépare les événements mesurés des axes d'analyse. Deux tables de faits portent les données quantitatives, cinq dimensions portent les axes, et deux tables techniques isolent la couche de calcul et les contrôles.",
  groupes: [
    { titre: 'Tables de faits', items: ['Fait_Ventes', 'Fait_Objectifs'] },
    {
      titre: 'Dimensions',
      items: ['Dim_Date', 'Dim_Commercial', 'Dim_Client', 'Dim_Produit', 'Dim_Canal'],
    },
    { titre: 'Tables techniques', items: ['_Mesures', '_Controles'] },
  ],
  note:
    "Les objectifs sont définis au grain commercial × mois, alors que les ventes sont à la ligne. Ils ne sont donc pas ventilés artificiellement par client, produit ou canal : ces axes filtrent le réalisé, pas la cible.",
  /* ----------------------------------------------------------------------
     CAPTURE DU MODÈLE POWER BI
     Déposer data-model.png ET data-model.webp dans public/assets/nolvea/,
     puis remplacer null par 'data-model'. La figure apparaît alors dans la
     section « modèle analytique ». Tant que la valeur vaut null, la section
     s'affiche sans capture plutôt qu'avec une image manquante.
     ---------------------------------------------------------------------- */
  capture: 'data-model' as string | null,
  captureAlt:
    "Vue du modèle de données Power BI : les tables de faits Fait_Ventes et Fait_Objectifs au centre, entourées des dimensions Dim_Date, Dim_Commercial, Dim_Client, Dim_Produit et Dim_Canal.",
  captureLegende:
    'Le modèle tel qu’il apparaît dans Power BI Desktop : deux tables de faits, cinq dimensions, deux tables techniques.',
};

export const dax = {
  titre: 'Un exemple de logique métier',
  mesure: 'Produit à surveiller',
  code: `Produit à surveiller =
VAR _CA = [CA]
VAR _CAMoyen = [CA moyen par produit]
VAR _Taux = [Taux de marge]
VAR _TauxRef = [Taux marge référence produits]
RETURN
    IF (
        _CA >= _CAMoyen
            && _Taux < _TauxRef,
        1,
        0
    )`,
  explication:
    "Identification dynamique des références réalisant un chiffre d'affaires supérieur à la moyenne tout en présentant une rentabilité inférieure à celle du portefeuille sélectionné. Les deux termes de comparaison se recalculent selon les filtres actifs : la liste des produits à surveiller change donc avec le contexte d'analyse.",
};

/* ------------------------------------------------------------- Pages du BI */

export interface PageBI {
  numero: string;
  titre: string;
  texte: string;
  etiquettes: string[];
  image: string;
  alt: string;
  legende: string;
  vignettes?: { image: string; alt: string; legende: string }[];
}

export const pagesBI: PageBI[] = [
  {
    numero: '01',
    titre: "Vue d'ensemble",
    texte:
      "Un cockpit de pilotage qui répond en quelques secondes à trois questions : où en est l'activité, sommes-nous au niveau attendu, et où se situent les écarts. Les cinq indicateurs de tête sont complétés par l'évolution par rapport au mois précédent et par l'écart en euros à l'objectif.",
    etiquettes: ['CA vs objectif', 'Évolution M-1', 'Atteinte par commercial', 'Rentabilité par catégorie'],
    image: 'overview',
    alt:
      "Page Vue d'ensemble du dashboard Power BI Nolvéa : cinq cartes d'indicateurs, évolution mensuelle du chiffre d'affaires comparée à l'objectif, atteinte de l'objectif par commercial, rentabilité par catégorie et répartition par canal.",
    legende:
      "01 — Vue d'ensemble. CA 16,45 M€, marge brute 4,60 M€, taux de marge 27,9 %, atteinte de l'objectif 99,4 %, panier moyen 1 380 €.",
  },
  {
    numero: '02',
    titre: 'Analyse commerciale',
    texte:
      "Une vue individuelle replace chaque commercial dans la performance collective tout en permettant d'analyser la structure de son portefeuille, sa marge et sa politique de remise. Deux tooltips personnalisés donnent le détail d'un commercial ou d'un client sans quitter la page.",
    etiquettes: ['Ranking dynamique', 'Top 10 clients', 'Remises', 'Tooltips personnalisés'],
    image: 'commercial',
    alt:
      "Page Analyse commerciale filtrée sur Camille Nguyen : indicateurs individuels, positionnement dans l'équipe avec rang 8 sur 11, top 10 clients et structure du portefeuille par segment.",
    legende:
      '02 — Analyse commerciale, filtrée sur Camille Nguyen : 2,67 M€ de CA, 92,8 % d’atteinte, 38 clients, 5,7 % de remise moyenne, rang 8 / 11.',
    vignettes: [
      {
        image: 'tooltip-commercial',
        alt:
          "Info-bulle commercial affichée au survol du classement : Sophie Lemaire, taux de remise moyen 4,8 %, taux de marge 29,1 %, marge brute 604,7 k€, montant des remises 103,9 k€.",
        legende:
          'Tooltip commercial — distingue deux commerciaux à performance proche mais à politique de remise différente.',
      },
      {
        image: 'tooltip-client',
        alt:
          "Info-bulle client affichée au survol du top 10 : Comptoir Rivoli 20, segment Hôtellerie, CA 43,2 k€, marge brute 13,8 k€, 50 commandes, taux de marge 32,0 %.",
        legende: 'Tooltip client — le détail d’un compte sans quitter la page.',
      },
    ],
  },
  {
    numero: '03',
    titre: 'Analyse produits & rentabilité',
    texte:
      "Le nuage volume × rentabilité positionne chaque référence selon sa quantité vendue, son taux de marge et son chiffre d'affaires porté par la taille de bulle. Deux lignes de référence situent le produit par rapport aux moyennes du portefeuille, et une matrice isole automatiquement les références à surveiller.",
    etiquettes: ['Volume × rentabilité', 'Lignes de référence', 'Format conditionnel', 'Logique DAX métier'],
    image: 'products',
    alt:
      "Page Analyse produits : nuage de points volume contre taux de marge avec lignes de référence, top 10 produits par chiffre d'affaires, matrice des produits à surveiller et rentabilité par catégorie.",
    legende:
      '03 — Analyse produits & rentabilité. 284,9 K unités vendues sur 89 références, taux de marge global 27,9 %.',
  },
  {
    numero: '04',
    titre: 'Décomposition de la marge',
    texte:
      "Un arbre de décomposition permet de partir de la marge brute globale et d'ouvrir progressivement catégorie, sous-catégorie, marque puis produit. L'exploration remplace une dizaine de graphiques figés tout en conservant un niveau de détail très fin.",
    etiquettes: ['Arbre de décomposition', 'Exploration hiérarchique', 'Filtres période / catégorie / marque'],
    image: 'margin-decomposition',
    alt:
      "Page Décomposition de la marge : arbre partant de 4 596,1 k€ de marge brute, ouvert sur Protection & EPI, chaussures de sécurité, marque Protexa puis références produit.",
    legende:
      '04 — Décomposition de la marge, ouverte sur quatre niveaux : catégorie, sous-catégorie, marque, produit.',
  },
];

/* --------------------------------------------------------------- Insights */

export interface Constat {
  titre: string;
  texte: string;
  chiffres: { valeur: string; legende: string }[];
}

export const constats: Constat[] = [
  {
    titre: "L'objectif est presque atteint, mais il masque une forte dispersion",
    texte:
      "Le chiffre d'affaires global atteint 99,4 % de l'objectif annuel, soit un écart de -92,5 k€. Lu seul, cet indicateur suggère une équipe homogène. La ventilation par commercial montre l'inverse : six commerciaux sur onze atteignent ou dépassent leur cible, et l'écart entre le premier et le dernier atteint vingt-neuf points.",
    chiffres: [
      { valeur: '99,4 %', legende: "d'atteinte globale" },
      { valeur: '111,5 %', legende: 'meilleur commercial' },
      { valeur: '82,5 %', legende: 'dernier commercial' },
    ],
  },
  {
    titre: 'Le chiffre d’affaires repart nettement sur le dernier mois',
    texte:
      "Le dernier mois disponible progresse de 26,5 % par rapport au mois précédent. Le dashboard signale le rebond ; il ne permet pas d'en établir la cause, qui demanderait une analyse complémentaire.",
    chiffres: [{ valeur: '+26,5 %', legende: 'dernier mois vs M-1' }],
  },
  {
    titre: 'Volume et rentabilité ne racontent pas la même histoire',
    texte:
      "Emballage alimentaire et Protection & EPI pèsent un chiffre d'affaires comparable, mais leur contribution relative à la marge est très différente. Juger la performance produit sur le seul volume de ventes conduirait à une lecture erronée du portefeuille.",
    chiffres: [
      { valeur: '3,1 M€ · 15,1 %', legende: 'Emballage alimentaire' },
      { valeur: '3,6 M€ · 34,6 %', legende: 'Protection & EPI' },
    ],
  },
  {
    titre: 'Deux familles concentrent près des deux tiers de la marge',
    texte:
      "Petit équipement cuisine et Protection & EPI totalisent environ 2,96 M€ des 4,60 M€ de marge brute. C'est ce qui justifie une page dédiée à la décomposition : l'essentiel de la rentabilité se joue sur un nombre restreint de branches.",
    chiffres: [
      { valeur: '≈ 1,71 M€', legende: 'Petit équipement cuisine' },
      { valeur: '≈ 1,25 M€', legende: 'Protection & EPI' },
      { valeur: '≈ 64 %', legende: 'de la marge brute totale' },
    ],
  },
  {
    titre: 'Le canal Terrain reste le premier contributeur',
    texte:
      "La vente terrain représente environ la moitié du chiffre d'affaires, devant le sédentaire et le web. Le rapport établit cette répartition ; aucune donnée du jeu ne permet d'en déduire qu'elle constitue un problème.",
    chiffres: [
      { valeur: '≈ 8,4 M€', legende: 'CA canal Terrain' },
      { valeur: '≈ 51 %', legende: 'du CA total' },
    ],
  },
  {
    titre: 'La page commerciale révèle des concentrations de portefeuille',
    texte:
      "Sur le commercial sélectionné en exemple, les deux premiers clients pèsent près des deux tiers du chiffre d'affaires, et un seul segment en représente environ 70 %. C'est exactement le type de dépendance qu'un classement par chiffre d'affaires seul ne fait pas apparaître.",
    chiffres: [
      { valeur: '≈ 63 %', legende: 'sur les 2 premiers clients' },
      { valeur: '≈ 70 %', legende: 'sur un seul segment' },
      { valeur: '26,3 %', legende: 'de taux de marge sur ce segment' },
    ],
  },
  {
    titre: 'Des références significatives mais nettement sous-rentables',
    texte:
      "La matrice des produits à surveiller fait apparaître des références au chiffre d'affaires élevé dont le taux de marge tombe autour de 12 à 13 %, contre 27,9 % au global. L'indicateur ouvre une investigation sur les prix, les coûts ou les remises sans prétendre trancher entre ces causes.",
    chiffres: [
      { valeur: '12–13 %', legende: 'taux de marge des références signalées' },
      { valeur: '27,9 %', legende: 'taux de marge global' },
    ],
  },
];

/* ----------------------------------------------------------------- Impact */

export const impact = {
  titre: 'Ce que le projet démontre',
  texte:
    "Le résultat opérationnel du scénario est le passage d'une préparation mensuelle d'environ 11 heures à un processus cible d'une quinzaine de minutes : déposer le fichier, actualiser, diffuser. Le résultat technique est ailleurs — dans la capacité de la chaîne à encaisser un changement de système source sans être réécrite.",
  points: [
    {
      titre: 'Opérationnel',
      items: [
        'Préparation mensuelle ramenée à un dépôt de fichier',
        'Chiffre d’affaires réconcilié après suppression des doublons',
        'Canaux et clés normalisés automatiquement',
        'Exploration autonome par commercial, client, produit ou catégorie',
      ],
    },
    {
      titre: 'Technique',
      items: [
        'Deux formats d’export absorbés par la même requête',
        'Détection dynamique de la ligne d’en-tête',
        'Contrôles de recette intégrés au modèle',
        'Modèle en étoile documenté et évolutif',
      ],
    },
  ],
};

export const stack = [
  'Power BI',
  'Power Query / M',
  'DAX',
  'Excel',
  'Data Modeling',
  'Data Quality',
];

export const savoirFaire = [
  {
    titre: 'Comprendre le besoin',
    items: ['Lecture d’un cahier des charges', 'Identification des populations utilisatrices', 'Traduction en indicateurs'],
  },
  {
    titre: 'Fiabiliser la donnée',
    items: ['Détection d’anomalies', 'Normalisation et dédoublonnage', 'Contrôles de recette chiffrés'],
  },
  {
    titre: 'Restituer et interpréter',
    items: ['Modélisation et couche DAX', 'Conception de pages lisibles', 'Lecture critique des résultats'],
  },
];

export const sommaire = [
  { id: 'probleme', libelle: 'Le problème' },
  { id: 'donnees', libelle: 'Données & qualité' },
  { id: 'solution', libelle: 'Le dashboard' },
  { id: 'insights', libelle: 'Insights métier' },
  { id: 'impact', libelle: 'Impact' },
];
