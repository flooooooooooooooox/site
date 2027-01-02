"use client";
import { useState } from "react";
import BenefitsBento from "@/components/sections/BenefitsBento";
import StorySection from "@/components/sections/StorySection";
import { METIERS } from "@/lib/bento-metiers";

/** Le metier choisi dans le bento change aussi les etapes de « Comment ca marche ». */
export default function ParcoursMetier() {
  const [metier, setMetier] = useState(METIERS[0].key);
  return (
    <>
      <BenefitsBento metier={metier} onMetier={setMetier} />
      <StorySection metier={metier} onMetier={setMetier} />
    </>
  );
}
