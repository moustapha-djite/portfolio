import { liens } from '../data/site'
import { Surtitre } from '../components/Layout'
import { metaDe, useMeta } from '../hooks/useMeta'

/* Seules les entrées renseignées apparaissent. Une ligne « à renseigner »
   sur une page contact publique dessert plus qu'elle n'informe. */
const entrees = [
  { cle: 'E-mail', valeur: liens.email, href: liens.email ? `mailto:${liens.email}` : null, externe: false },
  { cle: 'LinkedIn', valeur: 'Mouhamadou Moustapha Djite', href: liens.linkedin, externe: true },
  { cle: 'GitHub', valeur: liens.github, href: liens.github, externe: true },
  { cle: 'CV', valeur: 'Télécharger le CV', href: liens.cv, externe: false },
].filter((e) => e.href)

export default function Contact() {
  useMeta(...metaDe('/contact'))

  return (
    <div className="page-simple">
      <div className="enveloppe">
        <Surtitre>Contact</Surtitre>
        <h1 className="titre-section" style={{ fontSize: 'var(--t-h1)', maxWidth: '20ch', marginBottom: 'var(--e-5)' }}>
          Prenons contact
        </h1>
        <p className="chapeau" style={{ marginBottom: 'var(--e-7)' }}>
          Pour échanger au sujet d’une opportunité en Data ou en Business
          Intelligence, l’e-mail reste le plus simple.
        </p>

        <ul className="fiche-contact" style={{ maxWidth: 620 }}>
          {entrees.map((e) => (
            <li key={e.cle}>
              <span className="fiche-contact__cle">{e.cle}</span>
              <a
                className="fiche-contact__valeur"
                href={e.href as string}
                {...(e.externe ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {e.valeur}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
