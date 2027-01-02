"use client";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronsLeftRight, Mail, MessageSquare, type LucideIcon } from "lucide-react";
import type { Metier } from "@/lib/bento-metiers";

/**
 * Les dessins du bento qui repondent a la souris (et au doigt).
 *
 * Chaque geste montre ce que fait la carte : on regle le prix, on lit la
 * courbe, on compare avant et apres. Au repos, chaque dessin se lit sans rien
 * toucher. Ce sont des illustrations : le texte a cote dit tout.
 */

type Geste = React.PointerEvent<HTMLElement>;

/** Position du pointeur dans un element, de 0 a 1. */
const part = (e: Geste, el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
};

/** Au doigt, on garde la position choisie ; a la souris, on revient au repos en sortant. */
const sortie = (repos: () => void) => (e: Geste) => { if (e.pointerType === "mouse") repos(); };

/** La jauge de prix : trop bas ou trop haut, le devis n'est plus signe. */
export function DevisJeu({ t }: { t: Metier }) {
  const jauge = useRef<HTMLDivElement>(null);
  const [p, setP] = useState<number | null>(null);
  const zone = p === null || (p >= 0.33 && p <= 0.67) ? 1 : p < 0.33 ? 0 : 2;
  const bon = zone === 1;
  const regler = (e: Geste) => { if (jauge.current) setP(part(e, jauge.current)); };

  return (
    <div className="bf-art bf-docs" aria-hidden>
      <p className="bf-bubble">{t.message}</p>
      <div className="bf-price bf-drag" onPointerDown={regler} onPointerMove={regler} onPointerLeave={sortie(() => setP(null))}>
        <p><b>Aide au chiffrage</b><span>Prix du marché actuel</span></p>
        <div ref={jauge} className={`bf-gauge${p === null ? "" : " is-live"}${bon ? "" : " is-off"}`}>
          <i /><em style={{ left: `${Math.min(88, Math.max(12, (p ?? 0.5) * 100))}%` }}>{p === null ? "Votre prix" : ["Trop bas", "Bon prix", "Trop haut"][zone]}</em>
        </div>
        <p className="bf-scale">{["Trop bas", "Bon prix", "Trop haut"].map((z, i) => <span key={z} className={p !== null && i === zone ? "is-zone" : ""}>{z}</span>)}</p>
      </div>
      <div className="bf-doc">
        <div className="bf-doc-top"><b>Devis</b><Etat ok={bon} oui="Signé" non="À revoir" /></div>
        <p className="bf-doc-job">{t.job}</p>
        {t.lines.map((l, i) => (
          <p key={l} className="bf-line"><span>{l}</span><i style={{ width: [34, 46, 40][i] }} /></p>
        ))}
      </div>
      <div className="bf-doc bf-doc-b">
        <div className="bf-doc-top"><b>Facture</b><Etat ok={bon} oui="Payée" non="Attend" /></div>
        <p className="bf-doc-job">{t.job}</p>
        <p className="bf-line"><span>Travail terminé</span><i style={{ width: 40 }} /></p>
        <p className="bf-line"><span>Envoyée au client</span><Check size={14} strokeWidth={3} color="#15803D" /></p>
      </div>
    </div>
  );
}

function Etat({ ok, oui, non }: { ok: boolean; oui: string; non: string }) {
  return <span className={`bf-ok${ok ? "" : " is-non"}`}>{ok && <Check size={12} strokeWidth={3} />}{ok ? oui : non}</span>;
}

const RELANCES = [
  { Icon: MessageSquare, attend: "Devis à signer", fait: "Devis signé", par: "SMS" },
  { Icon: Mail, attend: "Facture impayée", fait: "Facture payée", par: "Gmail" },
];

/** On passe sur une ligne : la relance part, puis c'est regle. */
export function RelancesJeu() {
  // 0 : en attente, 1 : relance envoyee, 2 : regle.
  const [etats, setEtats] = useState([0, 0]);
  const minuteurs = useRef<number[]>([]);
  const arreter = () => { minuteurs.current.forEach((m) => window.clearTimeout(m)); minuteurs.current = []; };
  useEffect(() => arreter, []);

  const mettre = (i: number, v: number) => setEtats((e) => e.map((x, j) => (j === i ? v : x)));
  const relancer = (i: number) => {
    if (etats[i] !== 0) return;
    mettre(i, 1);
    minuteurs.current.push(window.setTimeout(() => mettre(i, 2), 750));
  };

  return (
    <div className="bf-art bf-stack" aria-hidden onPointerLeave={(e) => { if (e.pointerType === "mouse") { arreter(); setEtats([0, 0]); } }}>
      {RELANCES.map(({ Icon, attend, fait, par }, i) => (
        <p key={par} className={`bf-row bf-relance${etats[i] === 2 ? " bf-row-ok" : etats[i] === 1 ? " is-envoi" : ""}`} onPointerEnter={() => relancer(i)}>
          {etats[i] === 2 ? <Check size={15} strokeWidth={3} /> : <Icon size={15} />}
          <span>{[attend, "Relance envoyée", fait][etats[i]]}</span>
          {etats[i] !== 1 && <em>{par}</em>}
        </p>
      ))}
      <p className={`bf-row bf-row-ok${etats.every((e) => e === 2) ? " is-pop" : ""}`}><Check size={15} strokeWidth={3} /><span>Signé et payé</span></p>
    </div>
  );
}

const JOURS = ["Lun", "Mar", "Mer"];

/** Le jour survole devient celui ou l'equipe est sur place. */
export function PlanningJeu({ t, equipe }: { t: Metier; equipe: boolean }) {
  const [jour, setJour] = useState(0);
  return (
    <div className="bf-art bf-stack" aria-hidden onPointerLeave={sortie(() => setJour(0))}>
      {t.planning.map((p, i) => (
        <p key={p} className="bf-day" onPointerEnter={() => setJour(i)}>
          <b>{JOURS[i]}</b>
          <span className={i === jour ? "is-on" : ""}>{p}<em>{i === jour ? "Sur place" : i < jour ? "Fait" : "Prévu"}</em></span>
        </p>
      ))}
      {equipe && (
        <div className="bf-clock">
          <b>Pointage du jour</b>
          {["Arrivée pointée", "Départ pointé", "Heures prêtes pour la paie"].map((l) => (
            <p key={l} className="bf-row bf-row-ok"><Check size={15} strokeWidth={3} /><span>{l}</span></p>
          ))}
        </div>
      )}
    </div>
  );
}

const PASSE = "M0 62C22 58 34 34 58 38S92 66 116 54 138 30 150 32";
const PREVU = "M150 32C170 36 182 50 200 42S226 18 240 14";
/** Une semaine, en largeur sur le dessin. */
const SEMAINE = 18;

/** On suit la courbe, des semaines passees aux semaines prevues. */
export function CourbeJeu() {
  const passe = useRef<SVGPathElement>(null);
  const prevu = useRef<SVGPathElement>(null);
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);

  const lire = (e: Geste) => {
    const x = part(e, e.currentTarget) * 240;
    const trace = x <= 150 ? passe.current : prevu.current;
    if (!trace) return;
    // La courbe avance toujours vers la droite : on cherche le point par moities.
    let a = 0, b = trace.getTotalLength();
    for (let i = 0; i < 12; i++) {
      const m = (a + b) / 2;
      if (trace.getPointAtLength(m).x < x) a = m; else b = m;
    }
    setPoint({ x, y: trace.getPointAtLength(a).y });
  };

  const n = point ? Math.round((point.x - 150) / SEMAINE) : 0;
  const quand = n === 0 ? "Aujourd'hui" : `${n > 0 ? "Dans" : "Il y a"} ${Math.abs(n)} semaine${Math.abs(n) > 1 ? "s" : ""}`;

  return (
    <div className="bf-art" aria-hidden>
      <div className={`bf-curve${point ? " is-live" : ""}`}>
        <div className="bf-plot bf-drag" onPointerDown={lire} onPointerMove={lire} onPointerLeave={sortie(() => setPoint(null))}>
          <svg viewBox="0 0 240 84" preserveAspectRatio="none">
            <path d={`${PASSE}V84H0Z`} fill="rgba(36,85,214,0.1)" />
            <path ref={passe} d={PASSE} fill="none" stroke="#2455D6" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path ref={prevu} d={PREVU} fill="none" stroke="#2455D6" strokeWidth="2.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
            <path d="M150 6V84" stroke="rgba(27,42,74,0.25)" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
          </svg>
          {point && <><i className="bf-fil" style={{ left: `${point.x / 2.4}%` }} /><i className="bf-pt" style={{ left: `${point.x / 2.4}%`, top: point.y }} /></>}
        </div>
        <p>
          {point
            ? <span className="bf-quand" style={{ left: `${Math.min(76, Math.max(24, point.x / 2.4))}%` }}>{quand}</span>
            : <><span>Aujourd&apos;hui</span><span>Prévu</span></>}
        </p>
      </div>
      <p className="bf-accounts"><span><b>411</b> Client</span><span><b>706</b> Prestation</span><span><b>44571</b> TVA</span></p>
    </div>
  );
}

/** Une seule photo, et un curseur pour passer d'avant a apres. */
export function PhotosJeu({ Icon }: { Icon: LucideIcon }) {
  const [p, setP] = useState<number | null>(null);
  const glisser = (e: Geste) => setP(part(e, e.currentTarget));
  return (
    <div
      className={`bf-photos bf-drag${p === null ? "" : " is-live"}`}
      style={{ ["--p" as string]: `${Math.min(96, Math.max(4, (p ?? 0.5) * 100))}%` }}
      onPointerDown={glisser} onPointerMove={glisser} onPointerLeave={sortie(() => setP(null))}
    >
      <div className="bf-photo"><Icon size={34} strokeWidth={1.6} /><span>Avant</span></div>
      <div className="bf-photo is-after"><Icon size={34} strokeWidth={1.6} /><span>Après</span></div>
      <i className="bf-poignee"><b><ChevronsLeftRight size={14} strokeWidth={2.4} /></b></i>
    </div>
  );
}
