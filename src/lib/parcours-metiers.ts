import { METIERS } from "./bento-metiers";

/**
 * « Comment ca marche » selon le metier choisi dans le bento.
 * Un restaurateur n'attend pas un devis : il pointe, il encaisse, il paie son
 * equipe. Six parcours couvrent tous les metiers, toujours en six etapes.
 */
export type Vue =
  | "vocal" | "signature" | "planning" | "chantier" | "factures" | "declarations" | "depot"
  | "pointage" | "ticket" | "achats" | "paie" | "appel" | "preuve" | "mensuel" | "relance" | "reste";

export type Etape = { vue: Vue; title: string; desc: string };
export type Parcours = { titre: string; sous: string; etapes: Etape[]; note?: string };
export type ParcoursKey = "caisse" | "contrats" | "depannage" | "travaux" | "dates" | "general";

const METIERS_PAR_PARCOURS: Record<ParcoursKey, string[]> = {
  caisse: ["restaurateur", "boulanger", "commercant", "coiffeur", "esthetique"],
  contrats: ["nettoyage", "securite", "conciergerie", "transporteur"],
  depannage: ["plombier", "chauffagiste", "serrurier", "garagiste", "informatique"],
  travaux: ["electricien", "peintre", "macon", "paysagiste", "menuisier", "couvreur", "carreleur", "plaquiste"],
  dates: ["traiteur", "demenageur", "evenementiel", "photographe"],
  general: ["consultant", "autre"],
};

/** Ce qui change encore d'un commerce a l'autre. */
const CAISSE: Record<string, { equipe: string; planning: string; note: string }> = {
  restaurateur: { equipe: "La cuisine et la salle pointent", planning: "Services du midi et du soir, extras, remplacements", note: "Un groupe ou un repas d'entreprise à facturer\u00a0?" },
  boulanger: { equipe: "Le fournil et la vente pointent", planning: "Nuits, matins, week-ends, remplacements", note: "Une commande d'entreprise à facturer\u00a0?" },
  commercant: { equipe: "Toute la boutique pointe", planning: "Ouvertures, fermetures, samedis, remplacements", note: "Une entreprise vous passe commande\u00a0?" },
  coiffeur: { equipe: "Tout le salon pointe", planning: "Journées, samedis, congés, remplacements", note: "Un mariage à coiffer\u00a0?" },
  esthetique: { equipe: "Tout l'institut pointe", planning: "Journées, samedis, congés, remplacements", note: "Une prestation pour un mariage ou une entreprise\u00a0?" },
};

const VOCAL: Etape = {
  vue: "vocal",
  title: "Le devis part de votre voix",
  desc: "Un vocal sur WhatsApp entre deux clients, ou quelques touches sur l'application. Le devis se rédige avec vos prix et la bonne TVA sur chaque ligne.",
};

const caisse = (key: string): Parcours => {
  const c = CAISSE[key] ?? CAISSE.restaurateur;
  return {
    titre: "Du pointage à la TVA déclarée",
    sous: "Vous envoyez vos photos. Le reste se prépare tout seul.",
    note: `${c.note} Le devis se fait à la voix, en 3 minutes.`,
    etapes: [
      { vue: "pointage", title: "L'équipe pointe en arrivant", desc: `${c.equipe} avec un QR code ou un code personnel. Un retard ou une absence\u00a0? Vous êtes prévenu tout de suite.` },
      { vue: "planning", title: "Le planning suit", desc: `${c.planning} : chacun voit ses horaires sur son téléphone, et vous voyez qui est là.` },
      { vue: "ticket", title: "Le soir, une photo du ticket de caisse", desc: "Vous photographiez le ticket Z et vous l'envoyez sur WhatsApp. Les recettes du jour et la TVA sont relevées, sans rien recopier." },
      { vue: "achats", title: "Les factures fournisseurs, pareil", desc: "Une photo sur WhatsApp\u00a0: le fournisseur, le montant et la TVA sont lus. La TVA à récupérer est comptée." },
      { vue: "paie", title: "Les fiches de paie sont préparées", desc: "Elles partent des heures pointées, heures supplémentaires comprises, avec la déclaration sociale du mois. Vous ne payez plus 30\u00a0€ par fiche." },
      { vue: "reste", title: "La TVA est prête, vous voyez ce qui reste", desc: "Recettes, achats et salaires sont au même endroit. La déclaration de TVA est déjà remplie, et vous savez ce que le mois vous laisse." },
    ],
  };
};

const PARCOURS: Record<Exclude<ParcoursKey, "caisse">, Parcours> = {
  contrats: {
    titre: "Du devis signé à la paie préparée",
    sous: "Un devis signé une seule fois, puis tout revient chaque mois sans y penser.",
    etapes: [
      VOCAL,
      { vue: "signature", title: "Votre client signe une seule fois", desc: "Il reçoit le devis par e-mail ou SMS et le signe du doigt sur son téléphone. La date et l'heure de signature sont gardées." },
      { vue: "planning", title: "Le planning se remplit", desc: "Les passages s'inscrivent au planning. Chacun sait où aller et à quelle heure, et un remplacement se voit tout de suite." },
      { vue: "preuve", title: "L'équipe pointe sur place, photos à l'appui", desc: "Le pointage ne passe que sur le lieu de travail. La checklist et les photos montrent à votre client que c'est fait." },
      { vue: "mensuel", title: "La facture part toute seule chaque mois", desc: "Même prestation, même facture, à la bonne date et au format électronique. Les impayés sont relancés par SMS et par Gmail." },
      { vue: "paie", title: "La paie et la TVA sont préparées", desc: "Les fiches de paie partent des heures pointées, la déclaration de TVA de vos factures. Vous ne payez plus 30\u00a0€ par fiche." },
    ],
  },
  depannage: {
    titre: "De l'appel à la facture payée",
    sous: "Vous réparez. Les papiers suivent, du premier appel au paiement.",
    etapes: [
      { vue: "appel", title: "On décroche à votre place", desc: "Vous avez les mains prises\u00a0? La secrétaire virtuelle répond, note la demande, trie les urgences et place le rendez-vous." },
      { vue: "signature", title: "Le devis est signé sur place", desc: "Vous le dictez sur WhatsApp, il se rédige avec vos prix et la bonne TVA. Votre client signe du doigt, sur son téléphone." },
      { vue: "preuve", title: "Vous intervenez, les photos suivent", desc: "Avant, après, et la liste de ce qui a été fait. Tout se range dans la fiche du client, prêt en cas de question." },
      { vue: "factures", title: "La facture part aussitôt", desc: "Le devis signé devient une facture, sans rien retaper. Elle part au client au format électronique, avant que vous ayez repris la route." },
      { vue: "relance", title: "Un retard\u00a0? Il est relancé", desc: "Par SMS et par Gmail, sans que vous écriviez un mot. Dès que l'argent arrive, les relances s'arrêtent." },
      { vue: "declarations", title: "La TVA et la paie sont préparées", desc: "La TVA est calculée au fil de l'eau et la déclaration est déjà remplie. Si vous avez des salariés, leurs fiches de paie se préparent aussi." },
    ],
  },
  travaux: {
    titre: "Du devis dicté à la TVA déclarée",
    sous: "Vous n'intervenez qu'à la première étape. Le reste s'enchaîne tout seul.",
    etapes: [
      VOCAL,
      { vue: "signature", title: "Votre client signe sur son téléphone", desc: "Il reçoit le devis par e-mail ou SMS et le signe du doigt, sans imprimante ni rendez-vous. La date et l'heure de signature sont gardées." },
      { vue: "chantier", title: "Les travaux se planifient tout seuls", desc: "Vous donnez la date de début\u00a0: le planning se remplit, vous placez vos équipes et le stock baisse tout seul." },
      { vue: "factures", title: "Acompte, PV de réception, facture finale", desc: "Chaque document s'envoie tout seul au client, selon le mode de paiement choisi, puis se range au format de la facture électronique. Les impayés sont relancés par SMS et par Gmail, sans que vous écriviez un mot." },
      { vue: "declarations", title: "TVA, charges et paie préparées", desc: "La TVA est calculée au fil de l'eau, la déclaration est déjà remplie, et la paie et les charges se préparent à partir des heures pointées et de vos factures." },
      { vue: "depot", title: "Tout est déclaré, vous encaissez", desc: "La TVA part aux impôts, la déclaration de paie est déposée, et le bilan de fin d'année est signé par notre cabinet comptable partenaire. Vous voyez votre argent en temps réel." },
    ],
  },
  dates: {
    titre: "De la demande au solde payé",
    sous: "La date est réservée, l'acompte est demandé, et rien ne se perd avant le jour J.",
    etapes: [
      VOCAL,
      { vue: "signature", title: "Votre client signe et verse l'acompte", desc: "Il signe du doigt sur son téléphone, et la facture d'acompte part toute seule. Un devis sans réponse est relancé pour vous." },
      { vue: "planning", title: "La date est bloquée", desc: "Dès la signature, elle s'inscrit au planning. Vous voyez d'un coup d'œil ce qui est pris et ce qui reste libre." },
      { vue: "pointage", title: "Chacun sait où être, et quand", desc: "Vos équipes et vos extras ont leurs horaires sur leur téléphone, et pointent en arrivant." },
      { vue: "factures", title: "Le solde part tout seul", desc: "La facture finale reprend le devis et déduit l'acompte. Un retard\u00a0? Il est relancé par SMS et par Gmail." },
      { vue: "declarations", title: "La TVA et la paie sont préparées", desc: "La déclaration de TVA est déjà remplie, et les fiches de paie partent des heures pointées." },
    ],
  },
  general: {
    titre: "Du devis dicté à la facture payée",
    sous: "Vous n'intervenez qu'à la première étape. Le reste s'enchaîne tout seul.",
    etapes: [
      VOCAL,
      { vue: "signature", title: "Votre client signe sur son téléphone", desc: "Il reçoit le devis par e-mail ou SMS et le signe du doigt. La date et l'heure de signature sont gardées." },
      { vue: "planning", title: "La mission s'inscrit au planning", desc: "Vous donnez la date de début, le planning se remplit. Vous voyez ce qui est prévu et ce qui reste libre." },
      { vue: "factures", title: "La facture part à la bonne date", desc: "En une fois, avec un acompte ou chaque mois. Elle reprend le devis signé, au format électronique." },
      { vue: "relance", title: "Un retard\u00a0? Il est relancé", desc: "Par SMS et par Gmail, sans que vous écriviez un mot. Dès que l'argent arrive, les relances s'arrêtent." },
      { vue: "declarations", title: "La TVA est préparée", desc: "Elle est calculée au fil de l'eau et la déclaration est déjà remplie. Si vous avez des salariés, la paie suit." },
    ],
  },
};

export function parcoursKey(metier: string): ParcoursKey {
  const k = (Object.keys(METIERS_PAR_PARCOURS) as ParcoursKey[]).find((p) => METIERS_PAR_PARCOURS[p].includes(metier));
  return k ?? "general";
}

export function parcoursDe(metier: string): Parcours {
  const k = parcoursKey(metier);
  return k === "caisse" ? caisse(metier) : PARCOURS[k];
}

/** Pour les tests : chaque metier doit etre range une fois et une seule. */
export const METIERS_RANGES = Object.values(METIERS_PAR_PARCOURS).flat();
export const TOUS_LES_METIERS = METIERS.map((m) => m.key);
