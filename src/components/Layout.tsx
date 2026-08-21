import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profil, liens } from '../data/site';

/* ------------------------------------------------------------------ En-tête */

const routes = [
  { to: '/', libelle: 'Accueil' },
  { to: '/#projets', libelle: 'Projets' },
  { to: '/about', libelle: 'À propos' },
  { to: '/contact', libelle: 'Contact' },
];

export function Entete() {
  const [ouvert, setOuvert] = useState(false);
  const { pathname, hash } = useLocation();

  const estActif = (to: string) => {
    if (to === '/#projets') {
      return pathname === '/' && hash === '#projets';
    }

    if (to === '/') {
      return pathname === '/' && hash !== '#projets';
    }

    return pathname === to;
  };

  useEffect(() => setOuvert(false), [pathname, hash]);

  return (
    <header className="entete">
      <div className="enveloppe">
        <div className="entete__barre">
          <Link to="/" className="entete__marque">
            <span className="entete__accent" aria-hidden="true" />
            <span>
              <span className="entete__nom">{profil.nom}</span>
              <span className="entete__role">
                Data&nbsp;·&nbsp;Business Intelligence
              </span>
            </span>
          </Link>

          <nav className="entete__nav" aria-label="Navigation principale">
            {routes.map((r) => (
              <Link
                key={r.to}
                to={r.to}
                className={`entete__lien${estActif(r.to) ? ' active' : ''}`}
                aria-current={estActif(r.to) ? 'page' : undefined}
              >
                {r.libelle}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="entete__bascule"
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            onClick={() => setOuvert((v) => !v)}
          >
            <span className="sr-only">
              {ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            </span>

            <svg
              width="20"
              height="14"
              viewBox="0 0 20 14"
              aria-hidden="true"
            >
              {ouvert ? (
                <g
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  <line x1="3" y1="2" x2="17" y2="12" />
                  <line x1="17" y1="2" x2="3" y2="12" />
                </g>
              ) : (
                <g
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  <line x1="1" y1="2" x2="19" y2="2" />
                  <line x1="1" y1="7" x2="19" y2="7" />
                  <line x1="1" y1="12" x2="13" y2="12" />
                </g>
              )}
            </svg>
          </button>
        </div>
      </div>

      {ouvert && (
        <div className="entete__volet" id="menu-mobile">
          <div className="enveloppe">
            <nav aria-label="Navigation mobile">
              {routes.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className={`entete__lien${estActif(r.to) ? ' active' : ''}`}
                  aria-current={estActif(r.to) ? 'page' : undefined}
                >
                  {r.libelle}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

/* -------------------------------------------------------------- Pied de page */

export function Pied() {
  const annee = new Date().getFullYear();

  /* Seules les entrées réellement renseignées sont rendues : pas de lien
     inactif, pas de mention « à compléter ». */
  const entrees = [
    {
      cle: 'E-mail',
      valeur: liens.email,
      href: liens.email ? `mailto:${liens.email}` : null,
      externe: false,
    },
    {
      cle: 'LinkedIn',
      valeur: 'Mouhamadou Moustapha Djite',
      href: liens.linkedin,
      externe: true,
    },
    {
      cle: 'GitHub',
      valeur: liens.github,
      href: liens.github,
      externe: true,
    },
    {
      cle: 'CV',
      valeur: 'Télécharger',
      href: liens.cv,
      externe: false,
    },
  ].filter((e) => e.href);

  return (
    <footer className="pied" id="contact">
      <div className="enveloppe">
        <div className="pied__grille">
          <div>
            <h2
              className="titre-section"
              style={{ marginBottom: 'var(--e-4)' }}
            >
              Parlons de vos données
            </h2>

            <p style={{ color: 'var(--sur-marine-72)' }}>
              Je suis à l’écoute d’opportunités en
              Data&nbsp;/&nbsp;Business Intelligence. Le dossier complet du
              projet Nolvéa est consultable en ligne, et je peux détailler
              chaque choix technique sur demande.
            </p>
          </div>

          <div>
            <ul
              className="pied__liens"
              style={{
                flexDirection: 'column',
                gap: 'var(--e-3)',
              }}
            >
              {entrees.map((e) => (
                <li key={e.cle}>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      opacity: 0.6,
                      marginRight: 12,
                    }}
                  >
                    {e.cle}
                  </span>

                  <a
                    href={e.href as string}
                    {...(e.externe
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                  >
                    {e.valeur}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pied__bas">
          <span>
            © {annee} {profil.nom}
          </span>

          <span style={{ opacity: 0.7 }}>
            Nolvéa Distribution est une entreprise fictive · données
            synthétiques
          </span>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------------------------------------------- Primitives */

export function Surtitre({ children }: { children: React.ReactNode }) {
  return <p className="surtitre">{children}</p>;
}

export function Etiquettes({
  items,
  accent,
}: {
  items: readonly string[];
  accent?: boolean;
}) {
  return (
    <ul className="etiquettes">
      {items.map((t) => (
        <li
          key={t}
          className={accent ? 'etiquette etiquette--accent' : 'etiquette'}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Fleche() {
  return (
    <svg
      className="bouton__fleche"
      width="14"
      height="10"
      viewBox="0 0 14 10"
      aria-hidden="true"
    >
      <path
        d="M9 1l4 4-4 4M13 5H1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Bouton CV. Rendu uniquement si l’URL est renseignée dans src/data/site.ts.
 * Tant qu’elle vaut null, le bouton n’existe pas : pas de bouton grisé, pas
 * de téléchargement obsolète.
 */
export function BoutonCv({
  variante = 'ligne',
}: {
  variante?: 'plein' | 'ligne';
}) {
  if (!liens.cv) return null;

  return (
    <a
      className={`bouton bouton--${variante}`}
      href={liens.cv}
      download
    >
      Télécharger mon CV
    </a>
  );
}