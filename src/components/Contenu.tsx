import { useCallback, useEffect, useRef, useState } from 'react';
import type { Stat } from '../data/nolvea';

/* ------------------------------------------------------------ Visionneuse */

interface VisionneuseProps {
  src: string;
  alt: string;
  legende?: string;
  onFermer: () => void;
}

function Visionneuse({ src, alt, legende, onFermer }: VisionneuseProps) {
  const boite = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  /* Deux états seulement. À l'ouverture : « ajustée », l'image entière tient
     dans le viewport via object-fit: contain. Ensuite : « agrandie », l'image
     reprend sa taille naturelle et le conteneur défile. C'est le comportement
     attendu d'une visionneuse : on voit d'abord, on lit ensuite. */
  const [agrandie, setAgrandie] = useState(false);
  const [agrandissementUtile, setAgrandissementUtile] = useState(false);

  useEffect(() => {
    const precedent = document.activeElement as HTMLElement | null;
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFermer();
    };
    document.addEventListener('keydown', surTouche);
    document.body.style.overflow = 'hidden';
    boite.current?.focus();
    return () => {
      document.removeEventListener('keydown', surTouche);
      document.body.style.overflow = '';
      precedent?.focus();
    };
  }, [onFermer]);

  /* Le bouton d'agrandissement n'apparaît que s'il apporte quelque chose,
     c'est-à-dire si l'image ajustée est plus petite que sa taille réelle. */
  const mesurer = useCallback(() => {
    const img = image.current;
    const cadre = boite.current;
    if (!img || !cadre) return;
    setAgrandissementUtile(img.naturalWidth > img.clientWidth + 8);
  }, []);

  useEffect(() => {
    window.addEventListener('resize', mesurer);
    return () => window.removeEventListener('resize', mesurer);
  }, [mesurer]);

  /* En passant en taille réelle, on recentre le défilement : sans cela on
     atterrit sur le coin supérieur gauche de la capture. */
  const basculer = useCallback(() => {
    setAgrandie((v) => {
      const suivant = !v;
      if (suivant) {
        requestAnimationFrame(() => {
          const c = boite.current;
          if (!c) return;
          c.scrollLeft = (c.scrollWidth - c.clientWidth) / 2;
          c.scrollTop = (c.scrollHeight - c.clientHeight) / 2;
        });
      }
      return suivant;
    });
  }, []);

  return (
    <div
      className={`visionneuse${agrandie ? ' visionneuse--agrandie' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      tabIndex={-1}
      ref={boite}
      onClick={onFermer}
    >
      <div className="visionneuse__actions" onClick={(e) => e.stopPropagation()}>
        {agrandissementUtile && (
          <button type="button" className="visionneuse__action" onClick={basculer}>
            {agrandie ? 'Ajuster à l’écran' : 'Taille réelle'}
          </button>
        )}
        <button
          type="button"
          className="visionneuse__action visionneuse__fermer"
          onClick={onFermer}
        >
          <span aria-hidden="true">×</span>
          <span className="sr-only">Fermer l’aperçu</span>
        </button>
      </div>

      <img
        ref={image}
        className="visionneuse__image"
        src={src}
        alt={alt}
        onLoad={mesurer}
        onClick={(e) => {
          e.stopPropagation();
          if (agrandissementUtile) basculer();
        }}
      />

      {legende && <p className="visionneuse__legende">{legende}</p>}
    </div>
  );
}

/* ---------------------------------------------------------------- Figure */

interface FigureProps {
  /** Nom de base du fichier, sans extension. */
  nom: string;
  alt: string;
  dossier?: string;
  legende?: string;
  large?: boolean;
  priorite?: boolean;
}

export function Figure({
  nom,
  alt,
  dossier = 'nolvea',
  legende,
  large,
  priorite,
}: FigureProps) {
  const [ouvert, setOuvert] = useState(false);
  const base = `/assets/${dossier}/${nom}`;

  const ouvrir = useCallback(() => setOuvert(true), []);
  const fermer = useCallback(() => setOuvert(false), []);

  return (
    <figure className={large ? 'figure figure--large' : 'figure'}>
      <button type="button" className="figure__cadre" onClick={ouvrir}>
        <picture>
          <source srcSet={`${base}.webp`} type="image/webp" />
          <img
            src={`${base}.png`}
            alt={alt}
            loading={priorite ? 'eager' : 'lazy'}
            decoding="async"
          />
        </picture>
        <span className="figure__loupe" aria-hidden="true">
          Agrandir
        </span>
      </button>
      {legende && <figcaption>{legende}</figcaption>}
      {ouvert && <Visionneuse src={`${base}.png`} alt={alt} legende={legende} onFermer={fermer} />}
    </figure>
  );
}

/* ---------------------------------------------------------- Statistiques */

const LIBELLE_SOURCE: Record<string, string> = {
  mesure: 'Donnée mesurée',
  scenario: 'Paramètre du scénario',
};

export function Stats({
  items,
  colonnes = 4,
  encadre,
}: {
  items: readonly Stat[];
  colonnes?: 3 | 4;
  encadre?: boolean;
}) {
  return (
    <ul className={`stats stats--${colonnes}${encadre ? ' stats--encadre' : ''}`}>
      {items.map((s) => (
        <li key={s.legende}>
          <span className="stat__valeur">{s.valeur}</span>
          <span className="stat__legende">{s.legende}</span>
          {s.source && <span className="stat__source">{LIBELLE_SOURCE[s.source]}</span>}
        </li>
      ))}
    </ul>
  );
}

/* -------------------------------------------------------- Avertissement */

export function Avertissement({ etiquette, children }: { etiquette: string; children: React.ReactNode }) {
  return (
    <p className="avertissement">
      <span className="avertissement__puce">{etiquette}</span>
      <span>{children}</span>
    </p>
  );
}

/* ------------------------------------------- Signature : la rupture d'ERP */

const MOIS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export function RuptureErp({
  correspondances,
}: {
  correspondances: readonly { gescom: string; sage: string }[];
}) {
  return (
    <div className="rupture">
      <div className="rupture__mois" aria-hidden="true">
        {MOIS.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>

      <div className="rupture__piste" role="img" aria-label="Six mois au format GESCOM de janvier à juin, puis six mois au format SAGE X3 de juillet à décembre, dont trois mois avec des colonnes numériques exportées en texte d'octobre à décembre.">
        {Array.from({ length: 12 }, (_, i) => {
          const sage = i >= 6;
          const texte = i >= 9;
          const classe = !sage
            ? 'rupture__bloc rupture__bloc--gescom'
            : texte
              ? 'rupture__bloc rupture__bloc--texte'
              : 'rupture__bloc rupture__bloc--sage';
          return (
            <span key={i} className={classe} />
          );
        })}
      </div>

      <div className="rupture__entete" aria-hidden="true">
        <span>Janvier – juin</span>
        <span />
        <span>Juillet – décembre</span>
      </div>

      <div className="rupture__lignes">
        {correspondances.map((c) => (
          <div className="rupture__ligne" key={c.gescom + c.sage}>
            <span className="rupture__champ">{c.gescom}</span>
            <span className="rupture__fleche" aria-hidden="true">
              →
            </span>
            <span className="rupture__champ">{c.sage}</span>
          </div>
        ))}
      </div>

      <div className="rupture__legende">
        <span className="rupture__puce">
          <span className="rupture__carre" style={{ background: 'var(--marine)' }} />
          Format GESCOM
        </span>
        <span className="rupture__puce">
          <span className="rupture__carre" style={{ background: 'var(--turquoise)' }} />
          Format SAGE X3
        </span>
        <span className="rupture__puce">
          <span
            className="rupture__carre"
            style={{
              background:
                'repeating-linear-gradient(135deg,var(--turquoise),var(--turquoise) 3px,var(--turquoise-600) 3px,var(--turquoise-600) 6px)',
            }}
          />
          Colonnes numériques exportées en texte
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Pipeline */

export function Pipeline({ etapes }: { etapes: readonly { nom: string; detail: string }[] }) {
  return (
    <ol className="pipeline">
      {etapes.map((e, i) => (
        <li className="pipeline__etape" key={e.nom}>
          <span className="pipeline__rang">{String(i + 1).padStart(2, '0')}</span>
          <span className="pipeline__nom">{e.nom}</span>
          <span className="pipeline__detail">{e.detail}</span>
        </li>
      ))}
    </ol>
  );
}

/* ----------------------------------------------------------- Avant/Après */

interface Colonne {
  titre: string;
  items: readonly string[];
  duree: string;
}

export function AvantApres({ avant, apres }: { avant: Colonne; apres: Colonne }) {
  const rendre = (c: Colonne, variante: 'avant' | 'apres') => (
    <div className={`bascule__colonne bascule__colonne--${variante}`}>
      <p className="bascule__titre">{c.titre}</p>
      <ul className="bascule__liste">
        {c.items.map((i) => (
          <li key={i}>
            <span className="bascule__marque" aria-hidden="true">
              {variante === 'avant' ? '×' : '✓'}
            </span>
            <span>{i}</span>
          </li>
        ))}
      </ul>
      <p className="bascule__duree mono">{c.duree}</p>
    </div>
  );

  return (
    <div className="bascule">
      {rendre(avant, 'avant')}
      {rendre(apres, 'apres')}
    </div>
  );
}

/* ------------------------------------------------------------- Code DAX */

export function BlocCode({ titre, code }: { titre: string; code: string }) {
  return (
    <div className="code">
      <div className="code__entete">
        <span>{titre}</span>
        <span className="code__langue">DAX</span>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* ------------------------------------------------------- Listes de savoir */

export function Savoirs({
  groupes,
  colonnes = 3,
}: {
  groupes: readonly { titre: string; items: readonly string[] }[];
  colonnes?: 2 | 3;
}) {
  return (
    <div className={`savoirs savoirs--${colonnes}`}>
      {groupes.map((g) => (
        <div className="savoir" key={g.titre}>
          <p className="savoir__titre">{g.titre}</p>
          <ul>
            {g.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
