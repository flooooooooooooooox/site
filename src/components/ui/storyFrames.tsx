/**
 * Les vues de la chaine Cirrion, dessinees en SVG.
 *
 * Elles sont dessinees plutot que captees : une capture d'ecran vieillit a
 * chaque refonte de l'ERP, pese plusieurs centaines de kilo-octets et devient
 * illisible une fois reduite. Ces vues ne montrent qu'une idee chacune, pesent
 * quelques kilo-octets et restent nettes a toutes les tailles.
 *
 * Elles sont statiques : seul le fondu entre deux vues est anime, par opacity
 * sur le conteneur. Rien ne tourne en continu.
 */

import type { Vue } from "@/lib/parcours-metiers";

const BLUE = "#2455D6";
const INK = "#1B2A4A";
const GREEN = "#36C27A";

const sheet = (x: number, y: number, w: number, h: number, r = 14) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill="#FFFFFF" stroke="rgba(27,42,74,0.1)" />
);

const line = (x: number, y: number, w: number, o = 0.18, h = 7) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={INK} opacity={o} />
);

/** 1 — Le vocal WhatsApp devient un devis. */
export function FrameVocal() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Un message vocal se transforme en devis">
      {/* bulle vocale */}
      <rect x="54" y="74" width="292" height="78" rx="20" fill={BLUE} />
      <circle cx="92" cy="113" r="18" fill="#FFFFFF" opacity="0.95" />
      <path d="M87 105 L103 113 L87 121 Z" fill={BLUE} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
        const hgt = [14, 26, 38, 22, 44, 30, 18, 36, 24, 40, 20, 12][i];
        return (
          <rect key={i} x={126 + i * 16} y={113 - hgt / 2} width="6" height={hgt} rx="3" fill="#FFFFFF" opacity={0.85} />
        );
      })}
      <text x="322" y="142" textAnchor="end" fontSize="11" fill="#FFFFFF" opacity="0.7" fontFamily="system-ui">0:14</text>

      {/* la fleche de transformation */}
      <path d="M200 166 L200 198" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <path d="M192 190 L200 200 L208 190" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.5" />

      {/* le devis qui en sort */}
      {sheet(54, 212, 292, 134)}
      <rect x="54" y="212" width="292" height="34" rx="14" fill={BLUE} opacity="0.1" />
      <rect x="54" y="232" width="292" height="14" fill={BLUE} opacity="0.1" />
      <text x="74" y="235" fontSize="13" fontWeight="700" fill={BLUE} fontFamily="system-ui">DEVIS N° 2026-104</text>
      {line(74, 264, 150)}
      {line(282, 264, 44, 0.3)}
      {line(74, 286, 182)}
      {line(282, 286, 44, 0.3)}
      {line(74, 308, 124)}
      {line(282, 308, 44, 0.3)}
      <rect x="236" y="326" width="90" height="4" rx="2" fill={BLUE} opacity="0.25" />
      <text x="74" y="338" fontSize="11" fill={INK} opacity="0.45" fontFamily="system-ui">TVA 10 %</text>
    </svg>
  );
}

/** 2 — Le client signe sur son telephone. */
export function FrameSignature() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Le client signe le devis sur son téléphone">
      {/* telephone */}
      <rect x="112" y="40" width="176" height="320" rx="28" fill="#FFFFFF" stroke="rgba(27,42,74,0.14)" strokeWidth="1.5" />
      <rect x="168" y="54" width="64" height="7" rx="3.5" fill={INK} opacity="0.12" />

      {/* document a signer */}
      <rect x="134" y="80" width="132" height="166" rx="10" fill="#F6F9FF" stroke="rgba(36,85,214,0.14)" />
      <text x="148" y="104" fontSize="10" fontWeight="700" fill={BLUE} fontFamily="system-ui">DEVIS 2026-104</text>
      {line(148, 118, 90, 0.14, 5)}
      {line(148, 132, 104, 0.14, 5)}
      {line(148, 146, 72, 0.14, 5)}
      {line(148, 160, 96, 0.14, 5)}
      <text x="148" y="190" fontSize="9" fill={INK} opacity="0.4" fontFamily="system-ui">Bon pour accord</text>

      {/* la signature manuscrite */}
      <path
        d="M152 218 C166 198, 176 234, 188 212 C198 194, 206 230, 218 210 C228 194, 238 224, 252 206"
        fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round"
      />

      {/* cachet horodate */}
      <g transform="translate(200 288)">
        <circle r="42" fill={GREEN} opacity="0.1" />
        <circle r="42" fill="none" stroke={GREEN} strokeWidth="1.5" opacity="0.5" />
        <path d="M-15 2 L-5 13 L16 -10" fill="none" stroke={GREEN} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <text y="32" textAnchor="middle" fontSize="9" fontWeight="700" fill={GREEN} fontFamily="system-ui">SIGNÉ</text>
      </g>
      <text x="200" y="348" textAnchor="middle" fontSize="10" fill={INK} opacity="0.4" fontFamily="system-ui">
        Horodaté et archivé
      </text>
    </svg>
  );
}

/** 3 — Le planning se remplit et les salaries sont affectes. */
export function FramePlanning({ stock = true }: { stock?: boolean } = {}) {
  const filled = new Set(["0-1", "0-2", "1-2", "1-3", "2-0", "2-1", "2-4"]);
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Le planning se remplit et les salariés sont affectés">
      {sheet(40, 56, 320, 288, 18)}
      {/* en-tete jours */}
      {["L", "M", "M", "J", "V"].map((d, i) => (
        <text key={i} x={130 + i * 48} y={88} textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} opacity="0.35" fontFamily="system-ui">{d}</text>
      ))}
      <line x1="64" y1="104" x2="336" y2="104" stroke={INK} strokeOpacity="0.08" />

      {/* trois salaries, trois lignes */}
      {[0, 1, 2].map((row) => (
        <g key={row} transform={`translate(0 ${118 + row * 58})`}>
          <circle cx="82" cy="18" r="17" fill={BLUE} opacity={0.1 + row * 0.04} />
          <circle cx="82" cy="13" r="6" fill={BLUE} opacity="0.45" />
          <path d="M72 26 a10 10 0 0 1 20 0 Z" fill={BLUE} opacity="0.45" />
          {[0, 1, 2, 3, 4].map((col) => {
            const on = filled.has(`${row}-${col}`);
            return (
              <rect
                key={col}
                x={110 + col * 48} y="2" width="40" height="32" rx="8"
                fill={on ? BLUE : INK}
                opacity={on ? 0.85 - row * 0.12 : 0.05}
              />
            );
          })}
        </g>
      ))}

      {/* bandeau stock */}
      <rect x="64" y="300" width="272" height="30" rx="10" fill={GREEN} opacity="0.1" />
      <circle cx="84" cy="315" r="5" fill={GREEN} />
      <text x="100" y="319" fontSize="11" fontWeight="600" fill={INK} opacity="0.55" fontFamily="system-ui">
        {stock ? "Stock décompté automatiquement" : "Chacun voit ses horaires"}
      </text>
    </svg>
  );
}

/** 4 — Les factures s'enchainent et les impayes se relancent. */
export function FrameFactures() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Acompte, PV de réception et facture finale s'enchaînent">
      {/* pile : trois feuilles decalees */}
      <g opacity="0.45">{sheet(78, 62, 250, 150)}</g>
      <g opacity="0.7">{sheet(66, 80, 262, 162)}</g>
      {sheet(54, 100, 274, 176, 16)}

      <rect x="54" y="100" width="274" height="36" rx="16" fill={BLUE} opacity="0.1" />
      <rect x="54" y="120" width="274" height="16" fill={BLUE} opacity="0.1" />
      <text x="74" y="124" fontSize="12" fontWeight="700" fill={BLUE} fontFamily="system-ui">FACTURE FINALE</text>
      <rect x="236" y="108" width="74" height="20" rx="10" fill={GREEN} opacity="0.18" />
      <text x="273" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill={GREEN} fontFamily="system-ui">PAYÉE</text>

      {line(74, 156, 160)}
      {line(258, 156, 50, 0.3)}
      {line(74, 178, 126)}
      {line(258, 178, 50, 0.3)}
      {line(74, 200, 188)}
      {line(258, 200, 50, 0.3)}
      <rect x="200" y="222" width="108" height="5" rx="2.5" fill={BLUE} opacity="0.3" />
      <text x="74" y="250" fontSize="11" fill={INK} opacity="0.42" fontFamily="system-ui">Facture électronique · 2026</text>

      {/* relance automatique */}
      <rect x="54" y="300" width="274" height="46" rx="14" fill={BLUE} opacity="0.07" />
      <circle cx="82" cy="323" r="12" fill={BLUE} opacity="0.18" />
      <path d="M76 323 h12 M84 318 l5 5 l-5 5" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <text x="104" y="320" fontSize="11" fontWeight="700" fill={INK} opacity="0.6" fontFamily="system-ui">Relance envoyée</text>
      <text x="104" y="335" fontSize="10" fill={INK} opacity="0.4" fontFamily="system-ui">J+7 · sans intervention</text>
    </svg>
  );
}

/** 5 — TVA, URSSAF et DSN se preparent toutes seules. */
export function FrameDeclarations() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="TVA, URSSAF et DSN préparées automatiquement">
      {sheet(48, 48, 304, 304, 18)}
      <text x="72" y="86" fontSize="13" fontWeight="700" fill={BLUE} fontFamily="system-ui">CA3 — SEPTEMBRE</text>
      <line x1="72" y1="100" x2="328" y2="100" stroke={INK} strokeOpacity="0.08" />

      {[
        ["TVA collectée", 0.85],
        ["TVA déductible", 0.6],
        ["TVA à décaisser", 1],
      ].map(([label, strength], i) => (
        <g key={i} transform={`translate(0 ${124 + i * 52})`}>
          <text x="72" y="14" fontSize="11" fill={INK} opacity="0.5" fontFamily="system-ui">{label as string}</text>
          <rect x="222" y="0" width="106" height="26" rx="8" fill={BLUE} opacity={0.08 + (strength as number) * 0.1} />
          <rect x="238" y="11" width={54 * (strength as number)} height="5" rx="2.5" fill={BLUE} opacity="0.55" />
        </g>
      ))}

      {/* les deux autres declarations, cochees */}
      {[
        ["Charges sociales", 288],
        ["Déclaration de paie", 318],
      ].map(([label, y], i) => (
        <g key={i}>
          <circle cx="82" cy={(y as number) - 4} r="9" fill={GREEN} opacity="0.15" />
          <path d={`M78 ${(y as number) - 4} l3 3.5 l6 -7`} fill="none" stroke={GREEN} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="102" y={y as number} fontSize="11" fill={INK} opacity="0.5" fontFamily="system-ui">{label as string}</text>
        </g>
      ))}
    </svg>
  );
}

/** 6 — Tout est teletransmis, le bilan est signe. */
export function FrameDepot() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Déclarations télétransmises et bilan signé par le cabinet partenaire">
      {/* bilan en arriere-plan */}
      <g opacity="0.5">{sheet(96, 44, 220, 140)}</g>
      <text x="120" y="76" fontSize="11" fontWeight="700" fill={BLUE} opacity="0.55" fontFamily="system-ui">BILAN & LIASSE</text>
      {line(120, 92, 120, 0.12)}
      {line(120, 110, 150, 0.12)}
      {line(120, 128, 96, 0.12)}
      <text x="120" y="160" fontSize="10" fill={INK} opacity="0.35" fontFamily="system-ui">Signé par le cabinet partenaire</text>

      {/* cachet de teletransmission */}
      <g transform="translate(200 254)">
        <circle r="74" fill={BLUE} opacity="0.07" />
        <circle r="74" fill="none" stroke={BLUE} strokeWidth="2" opacity="0.3" strokeDasharray="5 7" />
        <circle r="54" fill={BLUE} opacity="0.1" />
        <path d="M-20 2 L-7 17 L22 -16" fill="none" stroke={BLUE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <text y="40" textAnchor="middle" fontSize="11" fontWeight="800" fill={BLUE} fontFamily="system-ui">TÉLÉTRANSMIS</text>
      </g>
      <text x="200" y="358" textAnchor="middle" fontSize="11" fill={INK} opacity="0.45" fontFamily="system-ui">
        DGFiP · Net-entreprises · Greffe
      </text>
    </svg>
  );
}


const txt = (x: number, y: number, t: string, size = 11, o = 0.55, w = 600, fill = INK, anchor: "start" | "middle" | "end" = "start") => (
  <text x={x} y={y} fontSize={size} fontWeight={w} fill={fill} opacity={o} textAnchor={anchor} fontFamily="system-ui">{t}</text>
);

const check = (x: number, y: number, r = 9) => (
  <g transform={`translate(${x} ${y}) scale(${r / 9})`}>
    <circle r="9" fill={GREEN} opacity="0.16" />
    <path d="M-4 0 l3 3.5 l6 -7" fill="none" stroke={GREEN} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Le pointage : un QR code a l'entree, l'equipe arrive. */
export function FramePointage() {
  const qr = ["1110111", "1010101", "1110111", "0001000", "1011101", "1100110", "1110011"];
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="L'équipe pointe avec un QR code">
      {sheet(44, 48, 312, 118, 16)}
      <rect x="62" y="64" width="86" height="86" rx="10" fill={BLUE} opacity="0.08" />
      {qr.flatMap((row, y) => [...row].map((c, x) => c === "1" && (
        <rect key={`${x}-${y}`} x={70 + x * 10} y={72 + y * 10} width="9" height="9" rx="1.5" fill={BLUE} />
      )))}
      {txt(168, 98, "Pointage du matin", 14, 0.85, 700)}
      {txt(168, 120, "QR code ou code personnel", 11, 0.5, 500)}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${186 + i * 58})`}>
          {sheet(44, 0, 312, 48, 12)}
          <circle cx="74" cy="24" r="14" fill={BLUE} opacity="0.12" />
          <circle cx="74" cy="20" r="5" fill={BLUE} opacity="0.5" />
          <path d="M66 31 a8 8 0 0 1 16 0 Z" fill={BLUE} opacity="0.5" />
          {line(100, 21, [92, 74, 84][i], 0.2)}
          {i < 2 ? (
            <>{txt(304, 28, "Arrivé", 11, 0.9, 700, "#1E8A52", "end")}{check(328, 24)}</>
          ) : (
            <><rect x="248" y="12" width="92" height="24" rx="12" fill="#F5B84F" opacity="0.22" />{txt(294, 28, "En retard", 11, 0.9, 700, "#8A5A00", "middle")}</>
          )}
        </g>
      ))}
    </svg>
  );
}

/** Un papier photographie dont on lit les lignes : ticket de caisse ou achat. */
function FramePhoto({ papier, lignes, label }: { papier: string; lignes: string[]; label: string }) {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label={label}>
      <g transform="rotate(-5 120 190)">
        <path d="M50 62 H190 V318 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 Z" fill="#FFFFFF" stroke="rgba(27,42,74,0.16)" />
        {txt(120, 92, papier, 12, 0.8, 700, INK, "middle")}
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{line(66, 116 + i * 26, [62, 74, 50, 68, 56, 70][i], 0.16, 6)}{line(152, 116 + i * 26, 24, 0.3, 6)}</g>)}
      </g>
      {/* cadre de l'appareil photo */}
      {["M34 74 V44 H64", "M206 44 H236 V74", "M34 316 V346 H64", "M206 346 H236 V316"].map((d) => (
        <path key={d} d={d} transform="translate(-10 0)" fill="none" stroke={BLUE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <path d="M238 196 h18 M250 188 l8 8 l-8 8" fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      {lignes.map((l, i) => (
        <g key={l} transform={`translate(0 ${96 + i * 70})`}>
          {sheet(268, 0, 118, 56, 12)}
          {txt(280, 21, l, 10.5, 0.65, 700)}
          <rect x="280" y="32" width={[62, 48, 56][i]} height="9" rx="4.5" fill={BLUE} opacity="0.5" />
          {check(370, 38, 8)}
        </g>
      ))}
    </svg>
  );
}

/** Les fiches de paie, tirees des heures pointees. */
export function FramePaie() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Les fiches de paie sont préparées à partir des heures pointées">
      <g opacity="0.45">{sheet(92, 46, 236, 180)}</g>
      <g opacity="0.7">{sheet(78, 62, 250, 190)}</g>
      {sheet(62, 80, 276, 200, 16)}
      <rect x="62" y="80" width="276" height="40" rx="16" fill={BLUE} opacity="0.1" />
      {txt(82, 105, "FICHE DE PAIE", 13, 1, 700, BLUE)}
      <rect x="242" y="90" width="80" height="20" rx="10" fill={GREEN} opacity="0.18" />
      {txt(282, 104, "PRÊTE", 10, 1, 700, "#1E8A52", "middle")}
      {["Heures pointées", "Heures supplémentaires", "Congés"].map((l, i) => (
        <g key={l}>{txt(82, 150 + i * 32, l, 11.5, 0.6)}{line(270, 142 + i * 32, 50, 0.3)}</g>
      ))}
      <line x1="82" y1="230" x2="318" y2="230" stroke={INK} strokeOpacity="0.1" />
      {txt(82, 257, "Net à payer", 12, 0.85, 700)}
      <rect x="250" y="246" width="70" height="12" rx="6" fill={BLUE} opacity="0.6" />
      <rect x="62" y="304" width="276" height="44" rx="14" fill={BLUE} opacity="0.07" />
      {check(86, 326, 10)}
      {txt(106, 330, "Déclaration sociale du mois préparée", 11.5, 0.7)}
    </svg>
  );
}

/** L'appel decroche : la demande est notee, le rendez-vous place. */
export function FrameAppel() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="La secrétaire virtuelle décroche et place le rendez-vous">
      <rect x="44" y="52" width="312" height="84" rx="20" fill={BLUE} />
      <circle cx="88" cy="94" r="22" fill="#FFFFFF" opacity="0.16" />
      <path d="M79 84 c2 -3 6 -3 7 0 l2 5 c1 2 -2 4 -2 5 c1 4 4 7 8 8 c1 0 3 -3 5 -2 l5 2 c3 1 3 5 0 7 c-8 5 -30 -12 -25 -25 Z" fill="#FFFFFF" />
      {txt(126, 90, "Appel en cours", 14, 1, 700, "#FFFFFF")}
      {txt(126, 110, "Cirrion répond pour vous", 11.5, 0.85, 500, "#FFFFFF")}
      {[["Demande notée", "Fuite, panne, serrure…"], ["Urgence repérée", "Elle passe devant les autres"], ["Rendez-vous placé", "Dans votre agenda"]].map(([a, b], i) => (
        <g key={a} transform={`translate(0 ${158 + i * 66})`}>
          {sheet(44, 0, 312, 54, 14)}
          {check(74, 27, 11)}
          {txt(100, 24, a, 12.5, 0.85, 700)}
          {txt(100, 41, b, 10.5, 0.5, 500)}
        </g>
      ))}
    </svg>
  );
}

/** Photos avant / apres et checklist. */
export function FramePreuve() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Photos avant et après, et checklist terminée">
      {["Avant", "Après"].map((l, i) => (
        <g key={l} transform={`translate(${44 + i * 162} 48)`}>
          <rect width="150" height="120" rx="14" fill={i ? BLUE : INK} opacity={i ? 0.14 : 0.08} />
          <path d="M14 98 L54 56 L82 84 L104 64 L138 98 Z" fill={i ? BLUE : INK} opacity={i ? 0.45 : 0.18} />
          <circle cx="112" cy="36" r="11" fill={i ? BLUE : INK} opacity={i ? 0.45 : 0.18} />
          <rect x="10" y="10" width="52" height="20" rx="10" fill="#FFFFFF" />
          {txt(36, 24, l, 10.5, 0.8, 700, INK, "middle")}
        </g>
      ))}
      {sheet(44, 186, 312, 164, 16)}
      {txt(64, 214, "Checklist", 13, 0.85, 700)}
      {txt(336, 214, "3 sur 3", 11, 1, 700, "#1E8A52", "end")}
      {[0, 1, 2].map((i) => <g key={i}>{check(74, 242 + i * 34, 10)}{line(96, 238 + i * 34, [170, 132, 156][i], 0.2, 8)}</g>)}
    </svg>
  );
}

/** La meme facture, chaque mois. */
export function FrameMensuel() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="La facture part toute seule chaque mois">
      {["Janvier", "Février", "Mars"].map((m, i) => (
        <g key={m} transform={`translate(0 ${48 + i * 78})`}>
          {sheet(44, 0, 312, 66, 14)}
          <rect x="60" y="14" width="38" height="38" rx="9" fill={BLUE} opacity="0.1" />
          <path d="M70 21 h12 l6 6 v18 h-18 Z M82 21 v6 h6" fill="none" stroke={BLUE} strokeWidth="2" strokeLinejoin="round" />
          {txt(114, 30, `Facture de ${m.toLowerCase()}`, 13, 0.85, 700)}
          {line(114, 42, 104, 0.16, 6)}
          <rect x="262" y="22" width="78" height="22" rx="11" fill={GREEN} opacity="0.18" />
          {txt(301, 37, "Envoyée", 10.5, 1, 700, "#1E8A52", "middle")}
        </g>
      ))}
      <rect x="44" y="290" width="312" height="56" rx="14" fill={BLUE} opacity="0.07" />
      <path d="M66 318 a11 11 0 1 1 3.5 8 M66 332 v-7 h7" fill="none" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {txt(104, 315, "Un seul devis signé", 12.5, 0.85, 700)}
      {txt(104, 332, "La facture revient chaque mois", 10.5, 0.55, 500)}
    </svg>
  );
}

/** La relance part, puis s'arrete au paiement. */
export function FrameRelance() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="La facture en retard est relancée, puis payée">
      {[["SMS envoyé", "Un rappel court et poli"], ["E-mail envoyé", "Depuis votre Gmail, facture jointe"]].map(([a, b], i) => (
        <g key={a} transform={`translate(${i * 34} ${54 + i * 96})`}>
          <rect x="44" y="0" width="278" height="76" rx="18" fill={BLUE} opacity={i ? 1 : 0.1} />
          {txt(68, 32, a, 13.5, 1, 700, i ? "#FFFFFF" : BLUE)}
          {txt(68, 53, b, 11, i ? 0.85 : 0.65, 500, i ? "#FFFFFF" : INK)}
        </g>
      ))}
      <path d="M200 242 v22 M192 256 l8 9 l8 -9" fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      {sheet(44, 280, 312, 68, 16)}
      {check(80, 314, 15)}
      {txt(110, 311, "Facture payée", 14, 0.9, 700)}
      {txt(110, 330, "Les relances s'arrêtent", 11, 0.55, 500)}
    </svg>
  );
}

/** Recettes, achats, salaires : ce qui reste. */
export function FrameReste() {
  return (
    <svg viewBox="0 0 400 400" width="100%" height="100%" role="img" aria-label="Recettes, achats, salaires et TVA : ce qu'il reste">
      {sheet(44, 48, 312, 226, 18)}
      {txt(66, 82, "Votre mois", 14, 0.9, 700)}
      {([["Recettes", 250, BLUE, 0.85], ["Achats", 112, INK, 0.22], ["Salaires", 86, INK, 0.22], ["TVA", 34, INK, 0.22]] as const).map(([l, w, c, o], i) => (
        <g key={l} transform={`translate(0 ${104 + i * 41})`}>
          {txt(66, 10, l, 11, 0.6)}
          <rect x="66" y="16" width={w} height="11" rx="5.5" fill={c} opacity={o} />
        </g>
      ))}
      <rect x="44" y="290" width="312" height="58" rx="16" fill={GREEN} opacity="0.14" />
      {check(78, 319, 13)}
      {txt(104, 316, "Ce qu'il vous reste", 13.5, 0.9, 700)}
      {txt(104, 334, "Déclaration de TVA déjà remplie", 11, 0.6, 500)}
    </svg>
  );
}

export const FRAMES: Record<Vue, () => React.JSX.Element> = {
  vocal: FrameVocal,
  signature: FrameSignature,
  planning: () => <FramePlanning stock={false} />,
  chantier: () => <FramePlanning />,
  factures: FrameFactures,
  declarations: FrameDeclarations,
  depot: FrameDepot,
  pointage: FramePointage,
  ticket: () => <FramePhoto papier="TICKET Z" lignes={["Recettes", "TVA par taux", "Total du jour"]} label="Une photo du ticket de caisse, les recettes et la TVA sont relevées" />,
  achats: () => <FramePhoto papier="FACTURE" lignes={["Fournisseur", "Montant", "TVA à récupérer"]} label="Une photo de la facture fournisseur, la TVA à récupérer est comptée" />,
  paie: FramePaie,
  appel: FrameAppel,
  preuve: FramePreuve,
  mensuel: FrameMensuel,
  relance: FrameRelance,
  reste: FrameReste,
};
