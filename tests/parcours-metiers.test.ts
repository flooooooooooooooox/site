import { describe, expect, it } from "vitest";
import { METIERS_RANGES, TOUS_LES_METIERS, parcoursDe, parcoursKey } from "../src/lib/parcours-metiers";

describe("comment ca marche selon le metier", () => {
  it("range chaque metier une fois et une seule", () => {
    expect([...METIERS_RANGES].sort()).toEqual([...TOUS_LES_METIERS].sort());
  });
  it("donne six etapes a tous, avec un titre et un texte", () => {
    for (const k of TOUS_LES_METIERS) {
      const p = parcoursDe(k);
      expect(p.etapes, k).toHaveLength(6);
      expect(new Set(p.etapes.map((e) => e.vue)).size, k).toBe(6);
      for (const e of p.etapes) expect(e.title.length && e.desc.length, k).toBeGreaterThan(0);
    }
  });
  it("n'impose aucune etape de devis au restaurateur", () => {
    const p = parcoursDe("restaurateur");
    expect(p.etapes[0].vue).toBe("pointage");
    for (const e of p.etapes) expect(`${e.title} ${e.desc}`).not.toMatch(/devis/i);
    expect(p.note).toMatch(/devis/);
  });
  it("parle de devis signe, jamais de contrat signe", () => {
    for (const k of TOUS_LES_METIERS) expect(JSON.stringify(parcoursDe(k)), k).not.toMatch(/contrat/i);
    expect(parcoursKey("nettoyage")).toBe("contrats");
  });
});
