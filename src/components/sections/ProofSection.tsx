import SectionTag from "@/components/ui/SectionTag";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GMAIL_USAGE } from "@/lib/gmail-usage";

/**
 * Ceux qui travaillent derriere Cirrion, en un bandeau qui defile : logo, nom,
 * role. Le defilement est une seule translation CSS ; il s'arrete au survol, et
 * devient une liste fixe si le visiteur a coupe les animations.
 *
 * La phrase sur Gmail doit rester dans la page : Google la lit pour valider
 * l'acces OAuth.
 */

/* ----- Logos ----- */

const LogoWhatsApp = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="#25D366" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const LogoMistral = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="2" y="3" width="20" height="3.4" rx="0.5" fill="#FFD800" />
    <rect x="2" y="8.3" width="20" height="3.4" rx="0.5" fill="#FF8205" />
    <rect x="2" y="13.6" width="20" height="3.4" rx="0.5" fill="#FA500F" />
    <rect x="2" y="18.9" width="20" height="2.1" rx="0.5" fill="#E10500" />
  </svg>
);

const LogoElevenLabs = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="6" y="4" width="3" height="16" rx="1.5" fill="#1B2A4A" />
    <rect x="15" y="4" width="3" height="16" rx="1.5" fill="#1B2A4A" />
  </svg>
);

const LogoGmail = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.908 1.528-1.147C21.69 2.28 24 3.434 24 5.457z" fill="#EA4335" />
  </svg>
);

const LogoBridge = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M12 3l7 3.5v1.5H5V6.5L12 3z" fill="#2563EB" />
    <path d="M6.5 10v6M10 10v6M14 10v6M17.5 10v6" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="5" y="17.5" width="14" height="1.8" rx="0.9" fill="#2563EB" />
  </svg>
);

/** B2Brouter : un document et sa coche de validation, pas le logo officiel. */
const LogoB2Brouter = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M6 2.5h8l4 4V20a1.5 1.5 0 01-1.5 1.5h-10A1.5 1.5 0 015 20V4a1.5 1.5 0 011-1.5z" fill="#fff" stroke="#16A34A" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M14 2.5v4h4" stroke="#16A34A" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M8.5 14l2.2 2.2L15.5 11.5" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Pas le logo officiel : une clementine, pour reconnaitre le cabinet d'un coup d'oeil. */
const LogoClementine = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="12" cy="13.5" r="8" fill="#F97316" />
    <circle cx="9.5" cy="11" r="2.2" fill="#FDBA74" fillOpacity=".7" />
    <path d="M12 5.5c.6-2 2.4-3 4.6-2.8-.4 2-2.3 3.2-4.6 2.8z" fill="#16A34A" />
  </svg>
);

/** Fiche de paie : la DSN part du meme calcul. */
const LogoOpenPaye = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="4.5" y="2.5" width="15" height="19" rx="2" fill="#fff" stroke="#7C3AED" strokeWidth="1.5" />
    <path d="M8 7.5h8M8 11h8M8 14.5h4.5" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="16" cy="17" r="2" fill="#7C3AED" />
  </svg>
);

/** Super PDP : un rond bleu, comme leur icone. */
const LogoSuperPdp = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
    <circle cx="12" cy="12" r="8.5" fill="#0000FF" />
  </svg>
);

/* ----- Donnees ----- */

const PARTENAIRES = [
  { Logo: LogoClementine, nom: "Clementine", role: "Signe votre bilan" },
  { Logo: LogoOpenPaye, nom: "OpenPaye", role: "Édite vos fiches de paie" },
  { Logo: LogoSuperPdp, nom: "Super PDP", role: "Plateforme agréée (PA)" },
  { Logo: LogoB2Brouter, nom: "B2Brouter", role: "Factures électroniques" },
  { Logo: LogoBridge, nom: "Bridge", role: "Relie votre banque" },
  { Logo: LogoWhatsApp, nom: "WhatsApp", role: "Reçoit vocaux et photos" },
  { Logo: LogoGmail, nom: "Gmail", role: "Envoie en votre nom" },
  { Logo: LogoMistral, nom: "Mistral AI", role: "Comprend vos demandes" },
  { Logo: LogoElevenLabs, nom: "ElevenLabs", role: "Répond au téléphone" },
];

const Liste = ({ copie = false }: { copie?: boolean }) => (
  <ul className={`pt-list${copie ? " pt-copy" : ""}`} aria-hidden={copie || undefined}>
    {PARTENAIRES.map(({ Logo, nom, role }) => (
      <li key={nom} className="pt-item">
        <span className="pt-logo"><Logo /></span>
        <span><b>{nom}</b>{role}</span>
      </li>
    ))}
  </ul>
);

export default function ProofSection() {
  return (
    <section className="pt">
      <div className="pt-head">
        <SectionTag>Nos partenaires</SectionTag>
        <h2 className="pt-h2">Vos papiers sont <span>entre de bonnes mains</span></h2>
        <p className="pt-sub">Cirrion prépare. Des spécialistes prennent le relais.</p>
      </div>

      <div className="pt-band">
        <div className="pt-track"><Liste /><Liste copie /></div>
      </div>

      <div className="pt-foot">
        {/* L'entreprise pilote : le produit a ete eprouve chez elle. */}
        <a href="https://www.propre-eclat.fr/" target="_blank" rel="noopener noreferrer" className="pt-field">
          <span>
            <strong>Testé chaque jour chez Propre Éclat</strong>, l&apos;entreprise de nettoyage de Josslyn,
            notre associé, près de Caen.
          </span>
          <ArrowRight size={18} aria-hidden />
        </a>
        <p className="pt-note">
          {GMAIL_USAGE}{" "}
          <Link href="/politique-de-confidentialite#donnees-google">Vos données Google en détail</Link>
        </p>
      </div>

      <style>{`
        .pt { padding: clamp(3.5rem,7vw,5.5rem) 0 clamp(2.5rem,5vw,4rem); }
        .pt-head { text-align: center; padding: 0 20px; }
        .pt-h2 {
          font-family: var(--font-nunito); font-weight: 800; font-size: clamp(1.9rem,4vw,2.8rem);
          line-height: 1.15; letter-spacing: -.02em; color: var(--text); text-wrap: balance;
        }
        .pt-h2 span { color: #2455D6; }
        .pt-sub { margin-top: .8rem; color: rgba(var(--text-rgb),0.7); font-size: 1rem; line-height: 1.55; text-wrap: balance; }

        .pt-band {
          margin: clamp(1.6rem,3.5vw,2.4rem) auto 0; max-width: 1320px; overflow: hidden;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
        }
        .pt-track { display: flex; width: max-content; animation: ptSlide 48s linear infinite; will-change: transform; }
        .pt-band:hover .pt-track { animation-play-state: paused; }
        /* Chaque liste finit par le meme ecart : la boucle se referme sans saut. */
        .pt-list { display: flex; gap: .7rem; padding: 4px .7rem 4px 0; margin: 0; list-style: none; }
        .pt-item {
          display: flex; align-items: center; gap: .7rem; flex-shrink: 0; padding: .6rem 1.1rem .6rem .65rem;
          border-radius: 14px; background: #FFFFFF; border: 1px solid rgba(36,85,214,0.13); white-space: nowrap;
        }
        .pt-item > span:last-child { color: rgba(var(--text-rgb),0.68); font-size: .82rem; line-height: 1.35; }
        .pt-item b { display: block; color: var(--text); font-size: .92rem; font-weight: 600; }
        .pt-logo { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: #F3F7FF; flex-shrink: 0; }
        @keyframes ptSlide { to { transform: translate3d(-50%,0,0); } }

        .pt-foot { max-width: 46rem; margin: clamp(1.6rem,3.5vw,2.2rem) auto 0; padding: 0 20px; text-align: center; }
        .pt-field {
          display: inline-flex; align-items: center; gap: .8rem; min-height: 44px; color: rgba(var(--text-rgb),0.75);
          font-size: .95rem; line-height: 1.5; text-decoration: none;
        }
        .pt-field strong { color: var(--text); font-weight: 600; }
        .pt-field svg { flex-shrink: 0; color: #2455D6; }
        .pt-field:hover strong { color: #2455D6; }
        .pt-note { margin-top: 1rem; font-size: .8rem; line-height: 1.6; color: rgba(var(--text-rgb),0.66); }
        .pt-note a { color: #2455D6; text-decoration: underline; text-underline-offset: 3px; }

        @media (prefers-reduced-motion: reduce) {
          .pt-band { -webkit-mask-image: none; mask-image: none; padding: 0 20px; }
          .pt-track { animation: none; width: auto; }
          .pt-list { flex-wrap: wrap; justify-content: center; padding-right: 0; width: 100%; }
          .pt-copy { display: none; }
        }
      `}</style>
    </section>
  );
}
