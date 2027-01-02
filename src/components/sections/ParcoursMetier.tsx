"use client";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import BenefitsBento from "@/components/sections/BenefitsBento";
import StorySection from "@/components/sections/StorySection";
import { METIERS } from "@/lib/bento-metiers";

/** Le metier choisi dans le bento change aussi les etapes de « Comment ca marche ». */
export default function ParcoursMetier() {
  const [metier, setMetier] = useState(METIERS[0].key);
  const etapes = useRef<HTMLDivElement>(null);

  const haut = () => etapes.current?.querySelector(".cm")?.getBoundingClientRect().top ?? 0;

  // Choisi depuis les etapes, le metier change aussi la hauteur du bento au-dessus :
  // on garde les boutons a la meme place a l'ecran.
  const choisirDepuisEtapes = (key: string) => {
    const avant = haut();
    flushSync(() => setMetier(key));
    const ecart = haut() - avant;
    if (ecart) window.scrollBy({ top: ecart, behavior: "instant" });
  };

  return (
    <>
      <BenefitsBento metier={metier} onMetier={setMetier} />
      <div ref={etapes}><StorySection metier={metier} onMetier={choisirDepuisEtapes} /></div>
    </>
  );
}
