import { Link } from 'react-router-dom';
import { profil, competences } from '../data/site';
import { projects } from '../data/projects';
import { BoutonCv, Etiquettes, Fleche, Surtitre } from '../components/Layout';
import { Savoirs } from '../components/Contenu';
import { metaDe, useMeta } from '../hooks/useMeta';
import { useReveal } from '../hooks/useReveal';

export default function Accueil() {
  useMeta(...metaDe('/'));
  useReveal();

  return (
    <>
      {/* ------------------------------------------------------------ Héros */}
      <section className="heros">
        <div className="enveloppe">
          <p className="heros__eyebrow">
            Data&nbsp;·&nbsp;Business Intelligence
          </p>

          <h1 className="heros__nom">{profil.nom}</h1>

          <p className="heros__role mono">{profil.role}</p>

          <p className="heros__tagline">{profil.tagline}</p>

          <div className="heros__actions">
            <a className="bouton bouton--plein" href="#projets">
              Voir mes projets <Fleche />
            </a>

            <BoutonCv />
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- Projets */}
      <section className="section" id="projets">
        <div className="enveloppe">
          <Surtitre>Projets sélectionnés</Surtitre>

          <h2 className="titre-section">
            Une chaîne complète, de l’export brut au tableau de bord
          </h2>

          <p className="intro-section">
            Chaque projet part d’un problème métier concret et va jusqu’à un
            outil utilisable.
          </p>

          <div className="projets-grid">
            {projects.map((project) => (
              <article className="projet reveler" key={project.id}>
                {project.visuel.type === 'image' ? (
                  <Link
                    to={project.href}
                    className="projet__visuel"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <picture>
                      <source
                        srcSet={`${project.visuel.base}.webp`}
                        type="image/webp"
                      />

                      <img
                        src={`${project.visuel.base}.png`}
                        alt={project.visuel.alt}
                        loading="eager"
                        decoding="async"
                      />
                    </picture>
                  </Link>
                ) : (
                  <Link
                    to={project.href}
                    className="projet__visuel projet__visuel--pipeline"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <div className="projet-pipeline">
                      <span className="projet-pipeline__badge">
                        {project.visuel.badge}
                      </span>

                      <div className="projet-pipeline__flux">
                        {project.visuel.etapes.map((etape, index, etapes) => (
                          <div
                            className="projet-pipeline__etape"
                            key={etape}
                          >
                            <span>{etape}</span>

                            {index < etapes.length - 1 && (
                              <span
                                className="projet-pipeline__fleche"
                                aria-hidden="true"
                              >
                                →
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </Link>
                )}

                <div className="projet__corps">
                  <p className="projet__nom mono">{project.nom}</p>

                  <h3 className="projet__titre">{project.titre}</h3>

                  <p className="projet__resume">
                    {project.resumeCourt}
                  </p>

                  <ul className="projet__stats">
                    {project.stats.map((stat) => (
                      <li key={`${project.id}-${stat.legende}`}>
                        <span
                          className="stat__valeur"
                          style={{ fontSize: '1.15rem' }}
                        >
                          {stat.valeur}
                        </span>

                        <span className="stat__legende">
                          {stat.legende}
                        </span>

                        {stat.source === 'scenario' && (
                          <span className="stat__source">
                            Paramètre du scénario
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className="projet__pied">
                    <Etiquettes items={project.etiquettes} />

                    <Link
                      to={project.href}
                      className="projet__cta"
                    >
                      Voir l'étude de cas <Fleche />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- Compétences */}
      <section className="section section--blanche">
        <div className="enveloppe">
          <Surtitre>Compétences</Surtitre>

          <h2 className="titre-section">
            Ce sur quoi je travaille
          </h2>

          <p className="intro-section">
            Le cœur de mon travail se situe entre la donnée brute et la
            décision : rendre une source exploitable, la modéliser, puis en
            tirer un outil lisible.
          </p>

          <div className="reveler">
            <Savoirs groupes={competences} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Présentation */}
      <section className="section">
        <div className="enveloppe">
          <Surtitre>En quelques mots</Surtitre>

          <h2
            className="titre-section"
            style={{ maxWidth: '22ch' }}
          >
            Je m’intéresse surtout à ce qui se passe avant le graphique
          </h2>

          <p
            className="chapeau"
            style={{ marginBottom: 'var(--e-5)' }}
          >
            {profil.accroche}
          </p>

          <p
            className="sourdine"
            style={{ marginBottom: 'var(--e-6)' }}
          >
            Un tableau de bord n’a de valeur que si les chiffres qu’il affiche
            se réconcilient. C’est pour cette raison que mes projets consacrent
            autant de place à la préparation et aux contrôles qu’à la
            restitution.
          </p>

          <Link to="/about" className="bouton bouton--ligne">
            En savoir plus <Fleche />
          </Link>
        </div>
      </section>
    </>
  );
}