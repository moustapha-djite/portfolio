import { Link } from 'react-router-dom';
import {
  meta,
  statsHeros,
  probleme,
  avantApres,
  ruptureErp,
  qualite,
  pipeline,
  modele,
  dax,
  pagesBI,
  constats,
  impact,
  stack,
  savoirFaire,
  sommaire,
} from '../data/nolvea';
import { Etiquettes, Fleche, Surtitre } from '../components/Layout';
import {
  AvantApres,
  Avertissement,
  BlocCode,
  Figure,
  Pipeline,
  RuptureErp,
  Savoirs,
  Stats,
} from '../components/Contenu';
import { metaDe, useMeta } from '../hooks/useMeta';
import { useReveal } from '../hooks/useReveal';

export default function Nolvea() {
  useMeta(...metaDe('/projects/nolvea'));
  useReveal();

  return (
    <>
      {/* ============================================================ HÉROS */}
      <section className="heros">
        <div className="enveloppe">
          <p className="heros__eyebrow">Étude de cas — Power BI</p>
          <h1 className="heros__nom" style={{ fontSize: 'var(--t-h1)', maxWidth: '18ch' }}>
            {meta.nom}
          </h1>
          <p
            className="chapeau"
            style={{ fontSize: 'clamp(1.15rem,1rem+0.7vw,1.5rem)', color: 'var(--encre)', maxWidth: '30ch', marginBottom: 'var(--e-5)' }}
          >
            {meta.titre}
          </p>
          <p className="chapeau" style={{ marginBottom: 'var(--e-6)' }}>
            {meta.resume}
          </p>

          <div style={{ marginBottom: 'var(--e-6)' }}>
            <Etiquettes items={meta.etiquettes} accent />
          </div>

          <Avertissement etiquette="Cas fictif">{meta.mentionFictif}</Avertissement>
        </div>
      </section>

      {/* --------------------------------------------------------- Chiffres */}
      <section className="section--serre" style={{ background: 'var(--blanc)', borderBottom: '1px solid var(--trait)' }}>
        <div className="enveloppe">
          <Stats items={statsHeros} colonnes={4} />
        </div>
      </section>

      {/* --------------------------------------------------------- Sommaire */}
      <div className="enveloppe">
        <nav className="sommaire" aria-label="Sommaire de l’étude de cas">
          {sommaire.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.libelle}
            </a>
          ))}
        </nav>
      </div>

      {/* ------------------------------------------------------ Capture clé */}
      <section className="section--serre">
        <div className="enveloppe">
          <div className="reveler">
            <Figure
              nom="overview"
              large
              priorite
              alt={pagesBI[0].alt}
              legende={pagesBI[0].legende}
            />
          </div>
        </div>
      </section>

      {/* ========================================================= PROBLÈME */}
      <section className="section section--blanche" id="probleme">
        <div className="enveloppe">
          <Surtitre>Le problème</Surtitre>
          <h2 className="titre-section" style={{ maxWidth: '24ch' }}>
            {probleme.titre}
          </h2>

          <div style={{ display: 'grid', gap: 'var(--e-4)', marginBottom: 'var(--e-7)' }}>
            {probleme.paragraphes.map((p) => (
              <p key={p.slice(0, 30)} className="sourdine">
                {p}
              </p>
            ))}
          </div>

          <div className="savoirs savoirs--3 reveler" style={{ marginBottom: 'var(--e-8)' }}>
            {probleme.points.map((p) => (
              <div className="savoir" key={p.titre}>
                <p className="savoir__titre">{p.titre}</p>
                <p style={{ fontSize: 'var(--t-petit)', color: 'var(--gris)' }}>{p.texte}</p>
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: 'var(--t-h3)', marginBottom: 'var(--e-5)' }}>
            Des anomalies qui avaient un impact réel
          </h3>
          <Stats items={probleme.anomalies} colonnes={3} encadre />

          {/* ------------------------------------------------- Avant / Après */}
          <div style={{ marginTop: 'var(--e-9)' }}>
            <Surtitre>Avant / Après</Surtitre>
            <h3 className="titre-section" style={{ maxWidth: '26ch' }}>
              Le même reporting, produit autrement
            </h3>
            <p className="intro-section">
              Le processus cible tient en trois gestes&nbsp;:{' '}
              {avantApres.workflow.map((w, i) => (
                <span key={w} className="mono" style={{ color: 'var(--marine)' }}>
                  {w}
                  {i < avantApres.workflow.length - 1 ? ' → ' : ''}
                </span>
              ))}
              .
            </p>

            <div className="reveler">
              <AvantApres avant={avantApres.avant} apres={avantApres.apres} />
            </div>

            <div style={{ marginTop: 'var(--e-5)' }}>
              <Avertissement etiquette="Scénario">{avantApres.note}</Avertissement>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================ DONNÉES & QUALITÉ */}
      <section className="section" id="donnees">
        <div className="enveloppe">
          <Surtitre>Données, qualité et modèle</Surtitre>
          <h2 className="titre-section" style={{ maxWidth: '26ch' }}>
            {ruptureErp.titre}
          </h2>
          <p className="intro-section">{ruptureErp.texte}</p>

          <div className="reveler">
            <RuptureErp correspondances={ruptureErp.correspondances} />
          </div>

          {/* ----------------------------------------------------- Qualité */}
          <div style={{ marginTop: 'var(--e-9)' }}>
            <h3 className="titre-section" style={{ maxWidth: '24ch' }}>
              {qualite.titre}
            </h3>
            <p className="intro-section">{qualite.texte}</p>

            <div
              style={{
                display: 'grid',
                gap: 'var(--e-6)',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                marginBottom: 'var(--e-7)',
              }}
              className="reveler"
            >
              <div className="savoir">
                <p className="savoir__titre">Traitements appliqués</p>
                <ul>
                  {qualite.traitements.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <Stats items={qualite.chiffres} colonnes={3} encadre />
              </div>
            </div>

            {/* --------------------------------------------------- Pipeline */}
            <h3 style={{ fontSize: 'var(--t-h3)', marginBottom: 'var(--e-5)' }}>
              La chaîne de traitement
            </h3>
            <div className="reveler" style={{ marginBottom: 'var(--e-9)' }}>
              <Pipeline etapes={pipeline} />
            </div>

            {/* ----------------------------------------------------- Modèle */}
            <h3 className="titre-section" style={{ maxWidth: '24ch' }}>
              {modele.titre}
            </h3>
            <p className="intro-section">{modele.texte}</p>

            <div className="reveler" style={{ marginBottom: 'var(--e-5)' }}>
              <Savoirs groupes={modele.groupes} />
            </div>

            {modele.capture && (
              <div className="reveler" style={{ marginBottom: 'var(--e-5)' }}>
                <Figure
                  nom={modele.capture}
                  large
                  alt={modele.captureAlt}
                  legende={modele.captureLegende}
                />
              </div>
            )}

            <p className="sourdine" style={{ fontSize: 'var(--t-petit)', marginBottom: 'var(--e-9)' }}>
              {modele.note}
            </p>

            {/* -------------------------------------------------------- DAX */}
            <h3 className="titre-section" style={{ maxWidth: '24ch' }}>
              {dax.titre}
            </h3>
            <p className="intro-section">{dax.explication}</p>
            <div className="reveler">
              <BlocCode titre={dax.mesure} code={dax.code} />
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== SOLUTION / BI */}
      <section className="section section--blanche" id="solution">
        <div className="enveloppe">
          <Surtitre>Le dashboard</Surtitre>
          <h2 className="titre-section" style={{ maxWidth: '24ch' }}>
            Quatre pages, du pilotage global à la cause d’un écart
          </h2>
          <p className="intro-section">
            Chaque page répond à une question différente et se filtre par période. La
            navigation, la réinitialisation des filtres et les info-bulles sont conçues
            pour un utilisateur qui ne connaît pas Power BI.
          </p>

          {pagesBI.map((p) => (
            <article className="page-bi" key={p.numero}>
              <div className="page-bi__entete">
                <span className="page-bi__numero">{p.numero}</span>
                <h3 className="page-bi__titre">{p.titre}</h3>
              </div>
              <p className="page-bi__texte">{p.texte}</p>
              <div className="page-bi__etiquettes">
                <Etiquettes items={p.etiquettes} />
              </div>

              <div className="reveler">
                <Figure nom={p.image} large alt={p.alt} legende={p.legende} />
              </div>

              {p.vignettes && (
                <div className="page-bi__vignettes reveler">
                  {p.vignettes.map((v) => (
                    <Figure key={v.image} nom={v.image} alt={v.alt} legende={v.legende} />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* ========================================================= INSIGHTS */}
      <section className="section" id="insights">
        <div className="enveloppe">
          <Surtitre>Insights métier</Surtitre>
          <h2 className="titre-section" style={{ maxWidth: '26ch' }}>
            Ce que les données permettent réellement de comprendre
          </h2>
          <p className="intro-section">
            Les constats ci-dessous sont lus directement dans le rapport. Là où une cause
            demanderait une analyse complémentaire, le texte le dit plutôt que de conclure.
          </p>

          <div className="constats reveler">
            {constats.map((c, i) => (
              <article className="constat" key={c.titre}>
                <span className="constat__rang">Constat {String(i + 1).padStart(2, '0')}</span>
                <h3 className="constat__titre">{c.titre}</h3>
                <p className="constat__texte">{c.texte}</p>
                <div className="constat__chiffres">
                  {c.chiffres.map((ch) => (
                    <p className="constat__chiffre" key={ch.legende}>
                      {ch.valeur}
                      <span>{ch.legende}</span>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================== IMPACT */}
      <section className="section section--blanche" id="impact">
        <div className="enveloppe">
          <Surtitre>Impact</Surtitre>
          <h2 className="titre-section" style={{ maxWidth: '24ch' }}>
            {impact.titre}
          </h2>
          <p className="intro-section">{impact.texte}</p>

          <div className="reveler" style={{ marginBottom: 'var(--e-8)' }}>
            <Savoirs groupes={impact.points} colonnes={2} />
          </div>

          <h3 style={{ fontSize: 'var(--t-h3)', marginBottom: 'var(--e-5)' }}>
            Compétences démontrées
          </h3>
          <div className="reveler" style={{ marginBottom: 'var(--e-7)' }}>
            <Savoirs groupes={savoirFaire} />
          </div>

          <h3 style={{ fontSize: 'var(--t-h3)', marginBottom: 'var(--e-4)' }}>
            Stack du projet
          </h3>
          <Etiquettes items={stack} />

          <div style={{ marginTop: 'var(--e-8)' }}>
            <Link to="/contact" className="bouton bouton--plein">
              Me contacter <Fleche />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
