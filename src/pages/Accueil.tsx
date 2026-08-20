import { Link } from 'react-router-dom';
import { profil, competences } from '../data/site';
import { meta, statsHeros } from '../data/nolvea';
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
          <p className="heros__eyebrow">Data&nbsp;·&nbsp;Business Intelligence</p>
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
          <h2 className="titre-section">Une chaîne complète, de l’export brut au tableau de bord</h2>
          <p className="intro-section">
            Chaque projet part d’un problème métier concret et va jusqu’à un outil utilisable.
          </p>

          <article className="projet reveler">
            <Link to="/projects/nolvea" className="projet__visuel" tabIndex={-1} aria-hidden="true">
              <picture>
                <source srcSet="/assets/nolvea/overview.webp" type="image/webp" />
                <img
                  src="/assets/nolvea/overview.png"
                  alt=""
                  width={1322}
                  height={811}
                  loading="eager"
                  decoding="async"
                />
              </picture>
            </Link>

            <div className="projet__corps">
              <p className="projet__nom mono">{meta.nom}</p>
              <h3 className="projet__titre">{meta.titre}</h3>
              <p className="projet__resume">{meta.resumeCourt}</p>

              <ul className="projet__stats">
                {statsHeros.map((s) => (
                  <li key={s.legende}>
                    <span className="stat__valeur" style={{ fontSize: '1.15rem' }}>
                      {s.valeur}
                    </span>
                    <span className="stat__legende">{s.legende}</span>
                    {/* Le marqueur n'apparaît que sur les valeurs issues du
                        scénario fictif : il attire l'œil exactement là où la
                        lecture pourrait devenir un contresens. */}
                    {s.source === 'scenario' && (
                      <span className="stat__source">Paramètre du scénario</span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="projet__pied">
                <Etiquettes items={meta.etiquettes} />
                <Link to="/projects/nolvea" className="projet__cta">
                  Voir l’étude de cas <Fleche />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ----------------------------------------------------- Compétences */}
      <section className="section section--blanche">
        <div className="enveloppe">
          <Surtitre>Compétences</Surtitre>
          <h2 className="titre-section">Ce sur quoi je travaille</h2>
          <p className="intro-section">
            Le cœur de mon travail se situe entre la donnée brute et la décision : rendre
            une source exploitable, la modéliser, puis en tirer un outil lisible.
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
          <h2 className="titre-section" style={{ maxWidth: '22ch' }}>
            Je m’intéresse surtout à ce qui se passe avant le graphique
          </h2>
          <p className="chapeau" style={{ marginBottom: 'var(--e-5)' }}>
            {profil.accroche}
          </p>
          <p className="sourdine" style={{ marginBottom: 'var(--e-6)' }}>
            Un tableau de bord n’a de valeur que si les chiffres qu’il affiche se
            réconcilient. C’est pour cette raison que mes projets consacrent autant de place
            à la préparation et aux contrôles qu’à la restitution.
          </p>
          <Link to="/about" className="bouton bouton--ligne">
            En savoir plus <Fleche />
          </Link>
        </div>
      </section>
    </>
  );
}
