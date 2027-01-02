import Link from "next/link";
import { Plus } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import SectionTag from "@/components/ui/SectionTag";
import { answers } from "@/components/sections/ManagementFaq";

const LIENS = [
  { href: "/roi", label: "Calculer ce que vous récupérez" },
  { href: "/comparatif", label: "Cirrion vs Obat, Sage, EBP" },
  { href: "/pointage-preuve-de-passage", label: "Pointage et preuve de passage" },
  { href: "/gestion-comptabilite", label: "Gestion et comptabilité" },
  { href: "/application", label: "L’application Cirrion" },
  { href: "/entreprise-nettoyage", label: "Entreprises de services" },
  { href: "/logiciel-devis", label: "Les usages par métier" },
];

/** Les questions de l'accueil, puis tous les liens utiles en une seule rangee. */
export default function HomeFaq() {
  return (
    <section className="hf">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: answers.map((a) => ({
          "@type": "Question", name: a.question,
          acceptedAnswer: { "@type": "Answer", text: a.answer },
        })),
      }} />
      <div className="hf-head">
        <SectionTag>Questions</SectionTag>
        <h2 className="hf-h2">Vos questions <span>sur Cirrion</span></h2>
      </div>

      <div className="hf-list">
        {answers.map((a) => (
          <details key={a.question} className="hf-item">
            <summary>{a.question.replace(" ?", "\u00a0?")}<Plus size={20} aria-hidden /></summary>
            <p>{a.answer}</p>
          </details>
        ))}
      </div>
      <p className="hf-more"><Link href="/faq">Voir toutes les questions</Link></p>

      <nav className="hf-links" aria-label="Pour aller plus loin">
        {LIENS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
      </nav>

      <style>{`
        .hf { max-width: 60rem; margin: 0 auto; padding: clamp(2rem,5vw,3.5rem) clamp(16px,4vw,3rem) clamp(2.5rem,5vw,4rem); }
        .hf-head { text-align: center; margin-bottom: 1.8rem; }
        .hf-h2 { font-family: var(--font-nunito); font-weight: 800; font-size: clamp(1.9rem,4vw,2.8rem); line-height: 1.15; color: var(--text); text-wrap: balance; }
        .hf-h2 span { color: #2455D6; }
        .hf-list { display: grid; gap: .7rem; max-width: 48rem; margin: 0 auto; }
        .hf-item { border-radius: 1.1rem; background: #FFFFFF; border: 1px solid rgba(36,85,214,0.14); }
        .hf-item[open] { border-color: rgba(36,85,214,0.4); }
        .hf-item summary {
          display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 60px;
          padding: .9rem 1.3rem; cursor: pointer; list-style: none; border-radius: 1.1rem;
          font-size: 1.02rem; font-weight: 600; line-height: 1.4; color: var(--text);
        }
        .hf-item summary::-webkit-details-marker { display: none; }
        .hf-item summary svg { flex-shrink: 0; color: #2455D6; transition: transform .2s ease; }
        .hf-item[open] summary svg { transform: rotate(45deg); }
        .hf-item summary:hover { color: #2455D6; }
        .hf-item summary:focus-visible, .hf a:focus-visible { outline: 3px solid rgba(36,85,214,0.4); outline-offset: 2px; }
        .hf-item p { padding: 0 1.3rem 1.2rem; color: rgba(var(--text-rgb),0.74); font-size: .98rem; line-height: 1.65; }
        .hf-more { text-align: center; margin-top: .6rem; }
        .hf-more a {
          display: inline-flex; align-items: center; min-height: 44px; color: #2455D6; font-weight: 600; font-size: .95rem;
          text-decoration: underline; text-underline-offset: 3px;
        }
        .hf-links { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; margin-top: 1.6rem; }
        .hf-links a {
          display: inline-flex; align-items: center; min-height: 44px; padding: 0 1.1rem; border-radius: 999px;
          background: rgba(36,85,214,0.07); color: #1B45B4; font-size: .9rem; font-weight: 600; text-decoration: none;
        }
        .hf-links a:hover { background: rgba(36,85,214,0.14); }
        @media (max-width: 640px) {
          .hf-links { display: grid; grid-template-columns: 1fr 1fr; }
          .hf-links a { justify-content: center; padding: .4rem .7rem; text-align: center; font-size: .86rem; line-height: 1.25; }
          .hf-links a:last-child { grid-column: 1 / -1; }
        }
        @media (prefers-reduced-motion: reduce) { .hf-item summary svg { transition: none; } }
      `}</style>
    </section>
  );
}
