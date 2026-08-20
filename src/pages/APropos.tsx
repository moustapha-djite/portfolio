import { Link } from 'react-router-dom'
import { profil, competences } from '../data/site'
import { Fleche, Surtitre } from '../components/Layout'
import { Savoirs } from '../components/Contenu'
import { metaDe, useMeta } from '../hooks/useMeta'
import { useReveal } from '../hooks/useReveal'

/* -------------------------------------------------------------------------
   PAGE À PROPOS
   Contenu volontairement court. Modifier les paragraphes ci-dessous.
   Ne rien affirmer qui ne soit exact : cette page se lit avec le CV.
   ------------------------------------------------------------------------- */

const paragraphes = [
  "Je travaille sur la chaîne qui va de la donnée opérationnelle à la décision : récupérer des exports imparfaits, les fiabiliser, les modéliser, puis construire l’outil qui permet au métier de se poser ses propres questions.",
  "Ce qui m’intéresse le plus se situe avant le graphique. Un tableau de bord n’a de valeur que si ses chiffres se réconcilient avec la source, et c’est généralement là que se joue la différence entre un rapport que l’on consulte et un rapport auquel on se fie.",
  "Je recherche un poste de Data Analyst ou de BI Analyst, sur des sujets de reporting, d’automatisation et de modélisation.",
]

export default function APropos() {
  useMeta(...metaDe('/about'))
  useReveal()

  return (
    <div className="page-simple">
      <div className="enveloppe">
        <Surtitre>À propos</Surtitre>
        <h1 className="titre-section" style={{ fontSize: 'var(--t-h1)', maxWidth: '20ch', marginBottom: 'var(--e-6)' }}>
          {profil.nom}
        </h1>

        <div className="page-simple__grille">
          <div style={{ display: 'grid', gap: 'var(--e-4)' }}>
            <p className="chapeau">{profil.tagline}</p>
            {paragraphes.map((p) => (
              <p key={p.slice(0, 24)} className="sourdine">{p}</p>
            ))}
            <div style={{ marginTop: 'var(--e-4)' }}>
              <Link to="/projects/nolvea" className="bouton bouton--ligne">
                Voir l’étude de cas Nolvéa <Fleche />
              </Link>
            </div>
          </div>

          <div className="reveler">
            <Savoirs groupes={competences} colonnes={2} />
          </div>
        </div>
      </div>
    </div>
  )
}
