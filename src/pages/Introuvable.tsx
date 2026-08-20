import { Link } from 'react-router-dom'
import { Fleche, Surtitre } from '../components/Layout'
import { useMeta } from '../hooks/useMeta'

export default function Introuvable() {
  useMeta('Page introuvable — Moustapha Djite', 'Cette page n’existe pas.')
  return (
    <div className="page-simple">
      <div className="enveloppe">
        <Surtitre>Erreur 404</Surtitre>
        <h1 className="titre-section" style={{ fontSize: 'var(--t-h1)', maxWidth: '18ch', marginBottom: 'var(--e-5)' }}>
          Cette page n’existe pas
        </h1>
        <p className="chapeau" style={{ marginBottom: 'var(--e-6)' }}>
          Le lien est peut-être obsolète. L’étude de cas Nolvéa reste accessible depuis
          l’accueil.
        </p>
        <Link to="/" className="bouton bouton--plein">
          Retour à l’accueil <Fleche />
        </Link>
      </div>
    </div>
  )
}
