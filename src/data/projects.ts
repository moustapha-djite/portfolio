import {
  meta as nolveaMeta,
  statsHeros as nolveaStats,
} from './nolvea';

export type ProjectStatSource = 'mesure' | 'scenario';

export interface ProjectStat {
  valeur: string;
  legende: string;
  source?: ProjectStatSource;
}

export type ProjectVisual =
  | {
      type: 'image';
      base: string;
      alt: string;
    }
  | {
      type: 'pipeline';
      etapes: readonly string[];
      badge: string;
    };

export interface ProjectCard {
  id: string;
  href: string;
  nom: string;
  titre: string;
  resumeCourt: string;
  etiquettes: readonly string[];
  stats: readonly ProjectStat[];
  visuel: ProjectVisual;
}

export const projects: readonly ProjectCard[] = [
  {
    id: 'nolvea-powerbi',
    href: '/projects/nolvea',
    nom: nolveaMeta.nom,
    titre: nolveaMeta.titre,
    resumeCourt: nolveaMeta.resumeCourt,
    etiquettes: nolveaMeta.etiquettes,
    stats: nolveaStats,
    visuel: {
      type: 'image',
      base: '/assets/nolvea/overview',
      alt: '',
    },
  },

  {
    id: 'nolvea-python',
    href: '/projects/nolvea-python',
    nom: 'Nolvéa Python Data Pipeline',
    titre: 'Pipeline de données contrôlé, testé et reproductible',
    resumeCourt:
      "Automatisation Python de l'ingestion de 12 exports Excel issus de deux ERP, avec Data Quality, réconciliation, Parquet et CI GitHub Actions.",
    etiquettes: [
      'Python',
      'Pandas',
      'Pytest',
      'GitHub Actions',
      'Parquet',
    ],
    stats: [
      {
        valeur: '12',
        legende: 'exports mensuels ingérés',
        source: 'mesure',
      },
      {
        valeur: '37 879 → 37 864',
        legende: 'lignes brutes puis finales',
        source: 'mesure',
      },
      {
        valeur: '15',
        legende: 'doublons supprimés',
        source: 'mesure',
      },
      {
        valeur: '0',
        legende: 'clés orphelines',
        source: 'mesure',
      },
    ],
    visuel: {
      type: 'pipeline',
      badge: 'CI passing',
      etapes: [
        'Excel',
        'Ingestion',
        'Data Quality',
        'Parquet',
      ],
    },
  },
];