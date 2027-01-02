import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import HomeFaq from "@/components/sections/HomeFaq";
import Services from "@/components/sections/Services";
import ParcoursMetier from "@/components/sections/ParcoursMetier";
import Pricing from "@/components/sections/Pricing";
import CtaBand from "@/components/sections/CtaBand";
import ProofSection from "@/components/sections/ProofSection";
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
        {/* Ce qu'on y gagne, puis comment ca tourne, etape par etape : les deux
            suivent le metier choisi. */}
        <ParcoursMetier />

        {/* 3 — Les partenaires, en un bandeau qui defile */}
        <ProofSection />

        {/* 4 — Ce que ça couvre. La section porte desormais son propre ciel :
               un aplat de plus ici l'assombrirait deux fois. */}
        <Services />

        {/* 5 — Prix */}
        <Pricing />

        {/* Questions, et les liens vers les pages dediees */}
        <HomeFaq />

        {/* 6 — Passage a l'acte */}
        <CtaBand />
      </div>
    </main>
  );
}
