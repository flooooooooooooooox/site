import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ManagementFaq from "@/components/sections/ManagementFaq";
import Services from "@/components/sections/Services";
import BenefitsBento from "@/components/sections/BenefitsBento";
import StorySection from "@/components/sections/StorySection";
import Link from "next/link";
import Pricing from "@/components/sections/Pricing";
import CtaBand from "@/components/sections/CtaBand";
import ProofSection from "@/components/sections/ProofSection";
import GmailDisclosure from "@/components/sections/GmailDisclosure";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, softwareJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cirrion — Logiciel de devis et factures pour artisans du bâtiment | Plus qu'un ERP",
  description:
    "Créez vos devis et factures avec Cirrion depuis WhatsApp ou l’application web. Un logiciel pour artisans du bâtiment : chantiers, paiements et relances.",
  keywords: [
    "Cirrion",
    "logiciel devis artisan",
    "logiciel facturation bâtiment",
    "devis WhatsApp artisan",
    "ERP artisan bâtiment",
    "logiciel électricien",
    "logiciel plombier",
    "logiciel maçon",
    "logiciel peintre",
    "logiciel menuisier",
    "logiciel couvreur",
    "logiciel carreleur",
    "logiciel chauffagiste",
    "modèle devis artisan",
    "e-facturation 2026 artisan",
    "devis vocal WhatsApp",
    "devis en 3 minutes",
    "facture artisan automatique",
    "relance impayé artisan",
    "signature électronique devis",
    "agent IA artisan",
    "réceptionniste IA bâtiment",
    "CRM bâtiment",
    "gestion chantier",
    "suivi heures salariés",
    "logiciel BTP français",
    "alternative Obat Batigest EBP",
    "meilleur logiciel artisan 2026",
  ],
  alternates: { canonical: "https://www.cirrion.eu" },
  openGraph: {
    title: "Cirrion — Logiciel de devis et factures pour artisans du bâtiment",
    description:
      "Devis et facturation depuis WhatsApp ou l’application web. Centralisez les chantiers, paiements et relances avec Cirrion.",
    url: "https://www.cirrion.eu",
    images: [{ url: "https://www.cirrion.eu/dashboard-cirrion.jpg", width: 1600, height: 787, alt: "Tableau de bord Cirrion — logiciel ERP artisan bâtiment" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cirrion — Devis artisan en 3 min depuis WhatsApp",
    description: "Logiciel de devis et facturation pour artisans du bâtiment. Vos modèles de devis, TVA auto, facture électronique 2026.",
    images: ["https://www.cirrion.eu/dashboard-cirrion.jpg"],
  },
});

export default function Home() {
  return (
    <main style={{ position: "relative", zIndex: 1 }}>
      <JsonLd data={softwareJsonLd} />
      {/* Six sections, pas onze : promesse → mecanique → preuve → couverture →
          prix → passage a l'acte. Le comparatif, le calculateur de ROI, le
          pointage et la FAQ ont leurs pages dediees, rassemblees plus bas. */}
      <Hero />
      <div style={{ position: "relative", zIndex: 2 }}>
        {/* Les benefices d'abord : ce qu'on y gagne, puis comment ca tourne */}
        <BenefitsBento />

        {/* 2 — La mecanique : ce que fait Cirrion, etape par etape */}
        <StorySection />

        {/* 3 — Le bandeau de confiance. Aucun filet ni aplat : le ciel de
               fond doit rester une seule etendue, du haut au bas de la page. */}
        <ProofSection />

        {/* 4 — Ce que ça couvre. La section porte desormais son propre ciel :
               un aplat de plus ici l'assombrirait deux fois. */}
        <Services />

        {/* 5 — Prix */}
        <Pricing />

        {/* Aller plus loin — une seule rangee de liens au lieu de sections fantomes */}
        <section style={{ padding: "clamp(2rem,5vw,3.5rem) 6vw" }}>
          <div
            style={{
              maxWidth: 1100,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
              gap: "0.9rem",
            }}
          >
            {[
              { href: "/essai-devis-vocal", label: "Essayer le devis vocal gratuit", sub: "Dictez, corrigez, téléchargez" },
              { href: "/roi", label: "Calculer ce que vous récupérez", sub: "Estimation en 30 secondes" },
              { href: "/comparatif", label: "Cirrion vs Obat, Sage, EBP", sub: "28 critères comparés" },
              { href: "/pointage-preuve-de-passage", label: "Pointage & preuve de passage", sub: "QR code, photos horodatées" },
              { href: "/faq", label: "Questions fréquentes", sub: "Toutes les réponses" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="go-further-card"
                style={{
                  display: "block",
                  padding: "1.1rem 1.3rem",
                  borderRadius: "0.9rem",
                  border: "1px solid rgba(36,85,214,0.16)",
                  background: "rgba(36,85,214,0.04)",
                  textDecoration: "none",
                  transition: "transform .22s ease, box-shadow .22s ease, border-color .22s ease, background .22s ease",
                }}
              >
                <span style={{ display: "flex", alignItems: "baseline", gap: "0.35rem", color: "#2455D6", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.2rem" }}>
                  {l.label}
                  {/* La fleche est sortie du texte : collee au libelle, elle
                      partait a la ligne toute seule sur les titres longs. */}
                  <span className="go-further-arrow" aria-hidden style={{ transition: "transform .22s ease" }}>→</span>
                </span>
                <span style={{ display: "block", color: "rgba(27,42,74,0.5)", fontSize: "0.78rem" }}>{l.sub}</span>
              </Link>
            ))}
          </div>
          <style>{`
            .go-further-card:hover {
              transform: translateY(-3px);
              background: rgba(36,85,214,0.08);
              border-color: rgba(36,85,214,0.4);
              box-shadow: 0 10px 22px -12px rgba(36,85,214,0.45);
            }
            .go-further-card:hover .go-further-arrow { transform: translateX(4px); }
            @media (prefers-reduced-motion: reduce) {
              .go-further-card, .go-further-arrow { transition: none !important; }
              .go-further-card:hover { transform: none; }
            }
          `}</style>
        </section>

        <section style={{ maxWidth: "56rem", margin: "0 auto", padding: "0 6vw" }}>
          <ManagementFaq showMore />
        </section>

        {/* 6 — Passage a l'acte */}
        <CtaBand />

        <GmailDisclosure />
      </div>
    </main>
  );
}
