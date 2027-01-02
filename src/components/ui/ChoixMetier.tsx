"use client";
import { useState } from "react";
import {
  BedDouble, BrickWall, Briefcase, Camera, Car, ChefHat, Croissant, Flame, Grid2x2, Hammer, House, KeyRound, Laptop, Layers, Package, PaintRoller, PartyPopper, Presentation, Scissors, ShieldCheck, Sparkles, SprayCan, Store, Trees, Truck, UtensilsCrossed, Wrench, Zap, type LucideIcon, Search,
} from "lucide-react";
import { METIERS, chercherMetiers, estMedicoSocial } from "@/lib/bento-metiers";

export const METIER_ICONS: Record<string, LucideIcon> = {
  nettoyage: SprayCan, plombier: Wrench, electricien: Zap, restaurateur: UtensilsCrossed, peintre: PaintRoller,
  macon: BrickWall, paysagiste: Trees, coiffeur: Scissors, garagiste: Car, menuisier: Hammer, couvreur: House,
  carreleur: Grid2x2, chauffagiste: Flame, plaquiste: Layers, serrurier: KeyRound, traiteur: ChefHat,
  boulanger: Croissant, commercant: Store, esthetique: Sparkles, demenageur: Package, transporteur: Truck,
  conciergerie: BedDouble, evenementiel: PartyPopper, photographe: Camera, informatique: Laptop,
  securite: ShieldCheck, consultant: Presentation, autre: Briefcase,
};

/** Metiers montres avant « Voir les 28 choix ». */
const SHORTLIST = 8;

/**
 * Le choix du metier : une recherche et des boutons. Le meme dans « Ce que vous
 * y gagnez » et dans « Comment ca marche » (`sombre` : version sur fond bleu nuit).
 */
export default function ChoixMetier({ metier, onMetier, sombre = false }: {
  metier: string;
  onMetier: (key: string) => void;
  sombre?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);
  const t = METIERS.find((m) => m.key === metier) ?? METIERS[0];

  const searching = query.trim() !== "";
  const found = chercherMetiers(query);
  const medico = searching && found.length === 0 && estMedicoSocial(query);
  const autre = METIERS[METIERS.length - 1];

  let shown = found;
  if (!searching && !all) {
    shown = METIERS.slice(0, SHORTLIST);
    // Un metier trouve par la recherche reste visible une fois choisi.
    if (!shown.includes(t)) shown = [...shown.slice(0, SHORTLIST - 1), t];
  } else if (searching && found.length === 0 && !medico) {
    shown = [autre];
  }

  const pick = (k: string) => { setQuery(""); setAll(false); onMetier(k); };

  return (
    <div className={`cm${sombre ? " is-sombre" : ""}`}>
      <form
        className="cm-search"
        role="search"
        onSubmit={(e) => { e.preventDefault(); if (searching && shown[0]) pick(shown[0].key); }}
      >
        <Search size={19} strokeWidth={2.1} aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher votre métier"
          aria-label="Rechercher votre métier"
          autoComplete="off"
          enterKeyHint="search"
        />
      </form>
      <p className="cm-hint" role="status">
        {medico
          ? "Cirrion ne s'adresse pas au médico-social."
          : searching && found.length === 0 && "Pas dans la liste ? Les fonctions sont les mêmes, choisissez « Autre métier »."}
      </p>
      <div className="cm-trades" role="group" aria-label="Choisir votre métier">
        {shown.map((m) => {
          const Icon = METIER_ICONS[m.key];
          return (
            <button key={m.key} type="button" className="cm-trade" aria-pressed={m.key === metier} onClick={() => pick(m.key)}>
              <Icon size={17} strokeWidth={2.1} aria-hidden />{m.label}
            </button>
          );
        })}
      </div>
      {!searching && (
        <button type="button" className="cm-all" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Voir moins de métiers" : `Voir les ${METIERS.length} choix`}
        </button>
      )}
      <style href="choix-metier" precedence="default">{CSS}</style>
    </div>
  );
}

const CSS = `
  .cm-search {
    display: flex; align-items: center; gap: .6rem; max-width: 27rem; margin: 1.4rem auto 0;
    padding: 0 1.1rem; border-radius: 999px; background: #FFFFFF; color: #2455D6;
    border: 1px solid rgba(36,85,214,0.3);
  }
  .cm-search:focus-within { border-color: #2455D6; outline: 3px solid rgba(36,85,214,0.25); }
  /* 16px au moins : en dessous, l'iPhone zoome a la saisie. */
  .cm-search input {
    flex: 1; min-width: 0; height: 50px; border: 0; outline: 0; background: none;
    font: inherit; font-size: 16px; color: var(--text);
  }
  .cm-search input::placeholder { color: rgba(var(--text-rgb),0.6); opacity: 1; }
  .cm-hint { font-size: .9rem; line-height: 1.5; color: rgba(var(--text-rgb),0.75); }
  .cm-hint:not(:empty) { margin-top: .8rem; }
  .cm-trades { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; max-width: 42rem; margin: 1rem auto 0; }
  .cm-all {
    min-height: 44px; margin-top: .4rem; padding: 0 1rem; border: 0; background: none; cursor: pointer;
    font: inherit; font-size: .9rem; font-weight: 600; color: #2455D6; text-decoration: underline; text-underline-offset: 3px;
  }
  .cm-trade {
    flex-shrink: 0; display: inline-flex; align-items: center; gap: .45rem;
    min-height: 44px; padding: 0 1.1rem; border-radius: 999px; cursor: pointer;
    border: 1px solid rgba(36,85,214,0.2); background: #FFFFFF; color: var(--text);
    font: inherit; font-size: .9rem; font-weight: 600;
  }
  .cm-trade:hover { border-color: #2455D6; }
  .cm-trade[aria-pressed="true"] { background: #2455D6; border-color: #2455D6; color: #FFFFFF; }
  .cm-trade:focus-visible { outline: 3px solid rgba(36,85,214,0.4); outline-offset: 2px; }
  @media (max-width: 640px) {
    .cm-trades { display: grid; grid-template-columns: 1fr 1fr; }
    .cm-trade { justify-content: center; padding: .3rem .5rem; line-height: 1.2; }
  }

  /* Sur le bloc bleu nuit : memes formes, memes places. */
  .is-sombre .cm-search { background: rgba(143,176,255,0.14); border-color: rgba(143,176,255,0.45); color: #BFD1FF; }
  .is-sombre .cm-search:focus-within { border-color: #8FB0FF; outline-color: rgba(143,176,255,0.4); }
  .is-sombre .cm-search input { color: #FFFFFF; color-scheme: dark; }
  .is-sombre .cm-search input::placeholder { color: #C3D1F0; }
  .is-sombre .cm-hint { color: #DCE7FF; }
  .is-sombre .cm-trade { background: rgba(143,176,255,0.12); border-color: rgba(143,176,255,0.32); color: #FFFFFF; }
  .is-sombre .cm-trade:hover { border-color: #8FB0FF; }
  .is-sombre .cm-trade[aria-pressed="true"] { background: #FFFFFF; border-color: #FFFFFF; color: #1B45B4; }
  .is-sombre .cm-trade:focus-visible { outline-color: rgba(143,176,255,0.7); }
  .is-sombre .cm-all { color: #BFD1FF; }
`;
