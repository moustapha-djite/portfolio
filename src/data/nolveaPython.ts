export const meta = {
  nom: 'Nolvéa Python Data Pipeline',
  titre: 'Pipeline de données contrôlé, testé et reproductible',
  resume:
    "Reprise du cas Nolvéa côté ingénierie : ingestion automatisée de douze exports Excel provenant de deux ERP, harmonisation des formats, contrôles de qualité, réconciliation et production de données prêtes à l'analyse.",
  mentionFictif:
    "Projet portfolio — entreprise et données entièrement fictives, conçues pour reproduire un contexte réaliste de reporting commercial B2B.",
  etiquettes: [
    'Python',
    'Pandas',
    'Pytest',
    'GitHub Actions',
    'Parquet',
    'Data Quality',
  ],
} as const;

export const statsHeros = [
  {
    valeur: '12',
    legende: 'exports mensuels ingérés',
    source: 'mesure',
  },
  {
    valeur: '2',
    legende: 'formats ERP absorbés',
    source: 'mesure',
  },
  {
    valeur: '37 864',
    legende: 'lignes finales fiabilisées',
    source: 'mesure',
  },
  {
    valeur: '0',
    legende: 'clés orphelines finales',
    source: 'mesure',
  },
] as const;

export const ruptureErp = {
  correspondances: [
    {
      gescom: 'ChiffreAffaires',
      sage: 'CA_Net',
    },
    {
      gescom: 'Cout',
      sage: 'CoutAchat',
    },
    {
      gescom: '—',
      sage: 'CodeEntrepot (ajoutée)',
    },
    {
      gescom: 'DateCommande (date Excel)',
      sage: 'DateCommande (texte JJ/MM/AAAA)',
    },
    {
      gescom: 'PrixUnitaire (nombre)',
      sage: 'PrixUnitaire (texte, virgule) oct. à déc.',
    },
    {
      gescom: 'Remise (nombre)',
      sage: 'Remise (texte, virgule) oct. à déc.',
    },
  ],
} as const;

export const pipeline = [
  {
    nom: 'Découverte',
    detail: 'Détection des 12 fichiers mensuels et contrôle des mois attendus.',
  },
  {
    nom: 'Ingestion',
    detail:
      'Lecture des fichiers Excel et identification automatique du format ERP à partir du schéma.',
  },
  {
    nom: 'Harmonisation',
    detail:
      'Renommage des colonnes, normalisation des dates, décimales, clés, remises et canaux.',
  },
  {
    nom: 'Data Quality',
    detail:
      'Contrôles sur les valeurs manquantes, dates, canaux et intégrité référentielle.',
  },
  {
    nom: 'Dédoublonnage',
    detail:
      'Suppression des doublons après normalisation afin de préserver la logique métier.',
  },
  {
    nom: 'Réconciliation',
    detail:
      'Validation des volumes, du CA, du coût, de la marge et de la distribution mensuelle.',
  },
  {
    nom: 'Sorties',
    detail:
      'Production de fichiers Parquet et du rapport de qualité quality_report.json.',
  },
] as const;

export const qualite = [
  {
    valeur: '37 879',
    legende: 'lignes brutes',
    source: 'mesure',
  },
  {
    valeur: '37 864',
    legende: 'lignes après dédoublonnage',
    source: 'mesure',
  },
  {
    valeur: '15',
    legende: 'doublons supprimés',
    source: 'mesure',
  },
  {
    valeur: '7 512,54 €',
    legende: 'impact CA contrôlé',
    source: 'mesure',
  },
] as const;

export const controles = [
  'CA avant dédoublonnage : 16 458 774,21 €',
  'CA final : 16 451 261,67 €',
  'Marge brute finale : 4 596 065,27 €',
  'Répartition mensuelle des 37 864 lignes vérifiée',
  'Dates normalisées à minuit et limitées à 2025',
  'Aucune remise manquante après traitement',
  'Aucun canal inconnu après harmonisation',
  'Aucun client, produit ou commercial orphelin',
] as const;

export const tests = [
  'ingestion des deux formats ERP et des douze fichiers mensuels',
  'schéma et types des données finales',
  'ordre des transformations et dédoublonnage',
  'règles de qualité et intégrité référentielle',
  'valeurs de réconciliation métier',
  'exécution automatique sous Ubuntu avec GitHub Actions',
] as const;

export const stack = [
  'Python',
  'Pandas',
  'OpenPyXL',
  'PyArrow',
  'Pytest',
  'GitHub Actions',
  'Parquet',
  'Git',
] as const;

export const github =
  'https://github.com/moustapha-djite/nolvea-python-data-pipeline';