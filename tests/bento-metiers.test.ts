import { describe, expect, it } from "vitest";
import { METIERS, chercherMetiers, estMedicoSocial, ordreCartes } from "../src/lib/bento-metiers";

const noms = (q: string) => chercherMetiers(q).map((m) => m.key);

describe("choix du metier", () => {
  it("met le nettoyage en premier et des cles uniques", () => {
    expect(METIERS[0].key).toBe("nettoyage");
    expect(new Set(METIERS.map((m) => m.key)).size).toBe(METIERS.length);
  });
  it("trouve sans accents, en majuscules et avec un mot proche", () => {
    expect(noms("ELECTRICIEN")[0]).toBe("electricien");
    expect(noms("maçon")[0]).toBe("macon");
    expect(noms("resto")[0]).toBe("restaurateur");
    expect(noms("ménage")[0]).toBe("nettoyage");
    expect(noms("patissier")[0]).toBe("boulanger");
  });
  it("rend tout si la recherche est vide, rien si elle est inconnue", () => {
    expect(chercherMetiers("  ")).toHaveLength(METIERS.length);
    expect(chercherMetiers("zzzz")).toHaveLength(0);
  });
  it("donne a chaque metier ses propres problemes", () => {
    for (const m of METIERS) {
      for (const q of [m.retard, m.imprevu, m.argent, m.paie, m.litige]) expect(q, m.key).toMatch(/\u00a0\?$/);
    }
    expect(new Set(METIERS.map((m) => m.probleme)).size).toBe(METIERS.length);
  });
  it("met en avant le pointage puis la paie pour un restaurateur, le devis pour un plombier", () => {
    const ordre = (k: string) => ordreCartes(METIERS.find((m) => m.key === k)!);
    expect(ordre("restaurateur").slice(0, 2)).toEqual(["planning", "paie"]);
    expect(ordre("plombier")[0]).toBe("devis");
    for (const m of METIERS) expect(new Set(ordreCartes(m)).size, m.key).toBe(6);
  });
  it("ne propose aucun metier du medico-social", () => {
    for (const q of ["infirmière", "EHPAD", "médecin", "aide-soignant", "aide à domicile", "kiné", "pharmacie", "ambulancier"]) {
      expect(chercherMetiers(q), q).toHaveLength(0);
      expect(estMedicoSocial(q), q).toBe(true);
    }
    for (const m of METIERS) expect(estMedicoSocial(m.label), m.label).toBe(false);
  });
});
