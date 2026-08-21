import { Link } from 'react-router-dom';

import {
  meta,
  statsHeros,
  ruptureErp,
  pipeline,
  qualite,
  controles,
  tests,
  stack,
  github,
} from '../data/nolveaPython';

import { Etiquettes, Fleche, Surtitre } from '../components/Layout';

import {
  Avertissement,
  Pipeline,
  RuptureErp,
  Stats,
} from '../components/Contenu';

import { useReveal } from '../hooks/useReveal';

export default function NolveaPython() {
  useReveal();

  return (
    <>
      {/* ======================================================== HÉROS */}
      <section className="heros">
        <div className="enveloppe">
          <p className="heros__eyebrow">
            Étude de cas · Python / Data Engineering
          </p>

          <h1
            className="heros__nom"
            style={{ fontSize: 'var(--t-h1)', maxWidth: '19ch' }}
          >
            {meta.nom}
          </h1>

          <p
            className="chapeau"
            style={{
              fontSize: 'clamp(1.15rem,1rem+0.7vw,1.5rem)',
              color: 'var(--encre)',
              maxWidth: '32ch',
              marginBottom: 'var(--e-5)',
            }}
          >
            {meta.titre}
          </p>

          <p
            className="chapeau"
            style={{ marginBottom: 'var(--e-6)', maxWidth: '70ch' }}
          >
            {meta.resume}
          </p>

          <div style={{ marginBottom: 'var(--e-6)' }}>
            <Etiquettes items={meta.etiquettes} accent />
          </div>
        
          <div style={{ marginBottom: 'var(--e-5)' }}>
           <a
           href={`${github}/actions/workflows/tests.yml`}
           target="_blank"
           rel="noreferrer"
           aria-label="Voir le statut des tests GitHub Actions"
          >
           <img
            src={`${github}/actions/workflows/tests.yml/badge.svg`}
            alt="Statut des tests Python"
            loading="lazy"
            decoding="async"
           />
         </a>
       </div>
          <div
            className="heros__actions"
            style={{ marginBottom: 'var(--e-6)' }}
          >
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="bouton bouton--plein"
            >
              Voir le code sur GitHub <Fleche />
            </a>

            <Link
              to="/projects/nolvea"
              className="bouton bouton--ligne"
            >
              Voir le projet Power BI associé <Fleche />
            </Link>
          </div>

          <Avertissement etiquette="Cas fictif">
            {meta.mentionFictif}
          </Avertissement>
        </div>
      </section>

      {/* ======================================================= CHIFFRES */}
      <section
        className="section--serre"
        style={{
          background: 'var(--blanc)',
          borderBottom: '1px solid var(--trait)',
        }}
      >
        <div className="enveloppe">
          <Stats items={statsHeros} colonnes={4} />
        </div>
      </section>

      {/* ======================================================= PIPELINE */}
      <section className="section">
        <div className="enveloppe">
          <Surtitre>Architecture</Surtitre>

          <h2 className="titre-section">
            De douze fichiers Excel à un jeu de données contrôlé
          </h2>

          <p className="intro-section">
            La chaîne automatise les transformations qui étaient réalisées dans
            Power Query, tout en ajoutant une couche de tests et de contrôles
            reproductibles.
          </p>

          <div className="reveler">
            <Pipeline etapes={pipeline} />
          </div>
        </div>
      </section>

      {/* =========================================================== ERP */}
      <section className="section section--blanche">
        <div className="enveloppe">
          <Surtitre>Deux ERP, un schéma final</Surtitre>

          <h2 className="titre-section">
            Absorber une rupture de format sans réécrire le pipeline
          </h2>

          <p className="intro-section">
            Les six premiers mois proviennent de GESCOM, puis la structure
            bascule vers SAGE X3. Le format est identifié à partir des colonnes
            présentes, et non du nom du fichier.
          </p>

          <div className="reveler">
            <RuptureErp correspondances={ruptureErp.correspondances} />
          </div>
        </div>
      </section>

      {/* ====================================================== QUALITÉ */}
      <section className="section">
        <div className="enveloppe">
          <Surtitre>Data Quality & réconciliation</Surtitre>

          <h2 className="titre-section">
            Contrôler ce qui entre, ce qui sort et ce qui a changé
          </h2>

          <p className="intro-section">
            Les contrôles ne se limitent pas au nombre de lignes : le pipeline
            vérifie également les valeurs financières, les clés métier, les
            dates et la répartition mensuelle.
          </p>

          <div
            className="reveler"
            style={{ marginBottom: 'var(--e-7)' }}
          >
            <Stats items={qualite} colonnes={4} />
          </div>

          <div className="reveler">
            {controles.map((controle) => (
              <p
                key={controle}
                className="chapeau"
                style={{
                  paddingBlock: 'var(--e-3)',
                  margin: 0,
                  borderBottom: '1px solid var(--trait)',
                }}
              >
                {controle}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= TESTS */}
      <section className="section section--blanche">
        <div className="enveloppe">
          <Surtitre>Tests automatisés & CI</Surtitre>

          <h2 className="titre-section">
            Un pipeline qui vérifie son propre résultat
          </h2>

          <p className="intro-section">
            La suite Pytest est exécutée automatiquement par GitHub Actions à
            chaque push. Le projet ne dépend donc pas uniquement d’une
            vérification manuelle sur le poste de développement.
          </p>

          <div
            className="reveler"
            style={{
              display: 'grid',
              gap: 'var(--e-3)',
              marginBottom: 'var(--e-7)',
            }}
          >
            {tests.map((test) => (
              <div
                key={test}
                style={{
                  padding: 'var(--e-4)',
                  border: '1px solid var(--trait)',
                  borderRadius: 'var(--rayon-s)',
                  background: 'var(--blanc)',
                }}
              >
                <span className="mono">✓ </span>
                {test}
              </div>
            ))}
          </div>

          <a
            href={`${github}/actions`}
            target="_blank"
            rel="noreferrer"
            className="bouton bouton--ligne"
          >
            Voir la CI sur GitHub <Fleche />
          </a>
        </div>
      </section>

      {/* ========================================================= STACK */}
      <section className="section">
        <div className="enveloppe">
          <Surtitre>Stack technique</Surtitre>

          <h2 className="titre-section">
            Une chaîne volontairement simple et maintenable
          </h2>

          <p className="intro-section">
            La V1 reste centrée sur l’ingestion, la qualité, les tests et la
            reproductibilité. L’objectif n’est pas d’ajouter des technologies
            pour complexifier artificiellement le projet.
          </p>

          <Etiquettes items={stack} />

          <div
            className="heros__actions"
            style={{ marginTop: 'var(--e-7)' }}
          >
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="bouton bouton--plein"
            >
              Explorer le dépôt GitHub <Fleche />
            </a>

            <Link
              to="/projects/nolvea"
              className="bouton bouton--ligne"
            >
              Voir Nolvéa Power BI <Fleche />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}