"use client";
import { useState } from "react";
import {
  Bell, Calculator, CalendarDays, Camera, Check, FileText, Mail, MessageSquare,
  PaintRoller, SprayCan, Wallet, Wrench, Zap, type LucideIcon,
} from "lucide-react";

/**
 * Six benefices, avant « Comment ca marche » : le visiteur comprend d'abord ce
 * qu'il y gagne, puis comment ca tourne.
 *
 * Chaque carte montre un bout de document plutot qu'une icone. Le metier choisi
 * change les exemples. Ce sont des exemples : aucun montant, aucun nom de client.
 *
 * Rien ne s'anime au defilement ; seul le changement de metier fait un fondu.
 */

type Trade = {
  key: string;
  label: string;
  Icon: LucideIcon;
  /** « Votre client demande … » */
  ask: string;
  message: string;
  job: string;
  lines: [string, string, string];
  /** « Vos … savent où aller » */
  team: string;
  planning: [string, string, string];
  proof: string;
  checks: [string, string, string];
};

const TRADES: Trade[] = [
  {
    key: "plombier", label: "Plombier", Icon: Wrench,
    ask: "un chauffe-eau", message: "Bonjour, mon chauffe-eau fuit. Vous pouvez le changer ?",
    job: "Remplacement chauffe-eau", lines: ["Dépose de l'ancien", "Chauffe-eau 200 L", "Pose et raccordement"],
    team: "Vos plombiers", planning: ["Chauffe-eau", "Salle de bain", "Dépannage fuite"],
    proof: "l'installation posée", checks: ["Raccords serrés", "Étanchéité testée", "Chantier propre"],
  },
  {
    key: "electricien", label: "Électricien", Icon: Zap,
    ask: "un nouveau tableau", message: "Bonjour, mon tableau électrique est à refaire. Vous passez quand ?",
    job: "Remplacement tableau", lines: ["Dépose de l'ancien", "Tableau 3 rangées", "Pose et repérage"],
    team: "Vos électriciens", planning: ["Tableau", "Mise aux normes", "Pose éclairage"],
    proof: "le tableau terminé", checks: ["Circuits repérés", "Différentiels testés", "Chantier propre"],
  },
  {
    key: "peintre", label: "Peintre", Icon: PaintRoller,
    ask: "un salon à repeindre", message: "Bonjour, je voudrais repeindre mon salon, murs et plafond.",
    job: "Peinture salon", lines: ["Protection et ponçage", "Sous-couche", "Deux couches de finition"],
    team: "Vos peintres", planning: ["Salon", "Cage d'escalier", "Façade"],
    proof: "les murs terminés", checks: ["Sols protégés", "Deux couches passées", "Chantier propre"],
  },
  {
    key: "nettoyage", label: "Nettoyage", Icon: SprayCan,
    ask: "un nettoyage de bureaux", message: "Bonjour, il nous faut un nettoyage de bureaux chaque semaine.",
    job: "Nettoyage de bureaux", lines: ["Sols et surfaces", "Sanitaires", "Vitres intérieures"],
    team: "Vos agents", planning: ["Bureaux", "Parties communes", "Vitrerie"],
    proof: "le passage effectué", checks: ["Sols lavés", "Sanitaires faits", "Poubelles vidées"],
  },
];

const DAYS = ["Lun", "Mar", "Mer"];

function Head({ Icon, title, children }: { Icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <div className="bf-text">
      <span className="bf-icon"><Icon size={19} strokeWidth={2} aria-hidden /></span>
      <h3 className="bf-title">{title}</h3>
      <p className="bf-desc">{children}</p>
    </div>
  );
}

export default function BenefitsBento() {
  const [key, setKey] = useState(TRADES[0].key);
  const t = TRADES.find((x) => x.key === key) ?? TRADES[0];

  return (
    <section id="avantages" className="bf">
      <div className="bf-wrap">
        <div className="bf-head">
          <span className="bf-eyebrow">Ce que vous y gagnez</span>
          <h2 className="bf-h2">Moins de bureau, <span>plus de chantier</span></h2>
          <p className="bf-sub">Choisissez votre métier, les exemples s&apos;adaptent.</p>
          <div className="bf-trades" role="group" aria-label="Choisir votre métier">
            {TRADES.map(({ key: k, label, Icon }) => (
              <button key={k} type="button" className="bf-trade" aria-pressed={k === key} onClick={() => setKey(k)}>
                <Icon size={17} strokeWidth={2.1} aria-hidden />{label}
              </button>
            ))}
          </div>
        </div>

        <div className="bf-grid">
          {/* 1 — la grande carte */}
          <article className="bf-card bf-main">
            <Head Icon={FileText} title="Devis et factures en quelques minutes">
              Votre client demande {t.ask} : <strong>l&apos;aide au chiffrage</strong> vous guide pour
              fixer le bon prix, au marché actuel. Le devis part, la facture suit quand le travail est
              fait, et fini les soirées à rattraper la paperasse.
            </Head>
            <div key={key} className="bf-art bf-docs" aria-hidden>
              <p className="bf-bubble">{t.message}</p>
              <div className="bf-price">
                <p><b>Aide au chiffrage</b><span>Prix du marché actuel</span></p>
                <div className="bf-gauge"><i /><em>Votre prix</em></div>
                <p className="bf-scale"><span>Trop bas</span><span>Bon prix</span><span>Trop haut</span></p>
              </div>
              <div className="bf-doc">
                <div className="bf-doc-top"><b>Devis</b><span className="bf-ok"><Check size={12} strokeWidth={3} />Signé</span></div>
                <p className="bf-doc-job">{t.job}</p>
                {t.lines.map((l, i) => (
                  <p key={l} className="bf-line"><span>{l}</span><i style={{ width: [34, 46, 40][i] }} /></p>
                ))}
              </div>
              <div className="bf-doc bf-doc-b">
                <div className="bf-doc-top"><b>Facture</b><span className="bf-ok"><Check size={12} strokeWidth={3} />Payée</span></div>
                <p className="bf-doc-job">{t.job}</p>
                <p className="bf-line"><span>Travail terminé</span><i style={{ width: 40 }} /></p>
                <p className="bf-line"><span>Envoyée au client</span><Check size={14} strokeWidth={3} color="#15803D" /></p>
              </div>
            </div>
          </article>

          {/* 2 */}
          <article className="bf-card">
            <Head Icon={Bell} title="Relances automatiques">
              Devis pas encore signés et factures impayées sont relancés tout seuls, au bon moment.
              Vous récupérez votre argent sans courir après vos clients.
            </Head>
            <div className="bf-art bf-stack" aria-hidden>
              <p className="bf-row"><MessageSquare size={15} /><span>Devis à signer</span><em>SMS</em></p>
              <p className="bf-row"><Mail size={15} /><span>Facture impayée</span><em>Gmail</em></p>
              <p className="bf-row bf-row-ok"><Check size={15} strokeWidth={3} /><span>Signé et payé</span></p>
            </div>
          </article>

          {/* 3 */}
          <article className="bf-card">
            <Head Icon={CalendarDays} title="Planning et pointage">
              {t.team} savent où aller, vous savez qui est sur place. Le planning se tient à jour sans
              appels dans tous les sens.
            </Head>
            <div key={key} className="bf-art bf-stack" aria-hidden>
              {t.planning.map((p, i) => (
                <p key={p} className="bf-day">
                  <b>{DAYS[i]}</b>
                  <span className={i === 0 ? "is-on" : ""}>{p}{i === 0 && <em>Sur place</em>}</span>
                </p>
              ))}
            </div>
          </article>

          {/* 4 */}
          <article className="bf-card bf-wide">
            <Head Icon={Calculator} title="Comptabilité et trésorerie sous contrôle">
              Votre comptable, ou notre cabinet partenaire, reçoit l&apos;export prêt, avec les bons numéros
              de compte et zéro ressaisie. Vous voyez ce qui rentre, ce qui sort, et les prochaines
              semaines à l&apos;avance.
            </Head>
            <div className="bf-art" aria-hidden>
              <div className="bf-curve">
                <svg viewBox="0 0 240 84" preserveAspectRatio="none">
                  <path d="M0 62C22 58 34 34 58 38S92 66 116 54 138 30 150 32V84H0Z" fill="rgba(36,85,214,0.1)" />
                  <path d="M0 62C22 58 34 34 58 38S92 66 116 54 138 30 150 32" fill="none" stroke="#2455D6" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                  <path d="M150 32C170 36 182 50 200 42S226 18 240 14" fill="none" stroke="#2455D6" strokeWidth="2.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
                  <path d="M150 6V84" stroke="rgba(27,42,74,0.25)" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
                </svg>
                <p><span>Aujourd&apos;hui</span><span>Prévu</span></p>
              </div>
              <p className="bf-accounts"><span><b>411</b> Client</span><span><b>706</b> Prestation</span><span><b>44571</b> TVA</span></p>
            </div>
          </article>

          {/* 5 */}
          <article className="bf-card bf-wide">
            <Head Icon={Wallet} title="Paie et DSN sans y penser">
              Les fiches de paie et les déclarations partent dans les temps. Et vous ne payez
              plus <strong>30&nbsp;€ par fiche de paie</strong>&nbsp;: c&apos;est de l&apos;argent gagné chaque mois.
            </Head>
            <div className="bf-art bf-pay" aria-hidden>
              <div className="bf-slip"><b>Par fiche de paie</b><s>30 €</s><span>Compris</span></div>
              <div className="bf-stack">
                <p className="bf-row bf-row-ok"><Check size={15} strokeWidth={3} /><span>Fiches prêtes</span></p>
                <p className="bf-row bf-row-ok"><Check size={15} strokeWidth={3} /><span>DSN déposée</span></p>
              </div>
            </div>
          </article>

          {/* 6 */}
          <article className="bf-card bf-wide">
            <Head Icon={Camera} title="Suivi de chantier en photos">
              Photos et checklist de fin de travail montrent {t.proof}. Vous prouvez le travail fait et vous
              évitez les litiges.
            </Head>
            <div key={key} className="bf-art bf-proof" aria-hidden>
              <div className="bf-photos">
                <div className="bf-photo"><t.Icon size={26} strokeWidth={1.6} /><span>Avant</span></div>
                <div className="bf-photo is-after"><t.Icon size={26} strokeWidth={1.6} /><span>Après</span></div>
              </div>
              <ul className="bf-checks">
                {t.checks.map((c) => <li key={c}><Check size={13} strokeWidth={3} />{c}</li>)}
              </ul>
            </div>
          </article>
        </div>
      </div>

      <style>{`
        /* Au-dessus des nuages de la section suivante, qui debordent vers le haut. */
        .bf { position: relative; z-index: 2; padding: clamp(3rem,7vw,5.5rem) 0 clamp(2rem,5vw,3.5rem); scroll-margin-top: 4rem; }
        .bf-wrap { max-width: 1180px; margin: 0 auto; padding: 0 clamp(16px,4vw,3rem); }
        .bf-head { text-align: center; margin-bottom: clamp(1.6rem,3.5vw,2.4rem); }
        .bf-eyebrow {
          display: inline-block; padding: 6px 20px; border-radius: 999px; margin-bottom: 1.1rem;
          border: 1px solid rgba(36,85,214,0.25); background: rgba(36,85,214,0.07); color: #2455D6;
          font-size: .78rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase;
        }
        .bf-h2 {
          font-family: var(--font-nunito); font-weight: 900; font-size: clamp(1.9rem,4vw,2.8rem);
          color: var(--text); line-height: 1.15; text-wrap: balance;
        }
        .bf-h2 span { color: #2455D6; }
        .bf-sub { margin-top: .8rem; color: rgba(var(--text-rgb),0.66); font-size: 1rem; line-height: 1.55; }
        .bf-trades { display: flex; justify-content: center; gap: .5rem; margin-top: 1.3rem; }
        .bf-trade {
          flex-shrink: 0; display: inline-flex; align-items: center; gap: .45rem;
          min-height: 44px; padding: 0 1.1rem; border-radius: 999px; cursor: pointer;
          border: 1px solid rgba(36,85,214,0.2); background: #FFFFFF; color: var(--text);
          font: inherit; font-size: .9rem; font-weight: 600;
        }
        .bf-trade:hover { border-color: #2455D6; }
        .bf-trade[aria-pressed="true"] { background: #2455D6; border-color: #2455D6; color: #FFFFFF; }
        .bf-trade:focus-visible { outline: 3px solid rgba(36,85,214,0.4); outline-offset: 2px; }

        .bf-grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 1rem; }
        .bf-card {
          display: flex; flex-direction: column; gap: 1.2rem; min-width: 0;
          padding: 1.4rem; border-radius: 1.4rem;
          background: #FFFFFF; border: 1px solid rgba(36,85,214,0.12);
        }
        .bf-main {
          grid-column: span 2; grid-row: span 2; padding: clamp(1.4rem,2.6vw,2.1rem);
          background: linear-gradient(155deg, #17337C 0%, #1F4CC4 100%); border-color: transparent;
        }
        .bf-wide { grid-column: span 2; display: grid; grid-template-columns: minmax(0,1.08fr) minmax(0,1fr); align-items: center; }
        .bf-icon {
          width: 38px; height: 38px; border-radius: 11px; display: grid; place-items: center;
          background: rgba(36,85,214,0.09); color: #2455D6; margin-bottom: .85rem;
        }
        .bf-title { font-family: var(--font-nunito); font-weight: 800; font-size: 1.1rem; line-height: 1.25; color: var(--text); text-wrap: balance; }
        .bf-desc { margin-top: .5rem; font-size: .9rem; line-height: 1.55; color: rgba(var(--text-rgb),0.7); }
        .bf-main .bf-icon { background: rgba(255,255,255,0.15); color: #FFFFFF; }
        .bf-main .bf-title { color: #FFFFFF; font-size: clamp(1.45rem,2.6vw,2rem); line-height: 1.15; }
        .bf-main .bf-desc { color: rgba(255,255,255,0.88); font-size: 1rem; max-width: 30rem; }

        .bf-art { margin-top: auto; min-width: 0; font-size: .8rem; color: var(--text); }
        .bf-wide .bf-art { margin-top: 0; }
        .bf-art[class] { animation: bf-in .3s ease both; }
        @keyframes bf-in { from { opacity: .35; } to { opacity: 1; } }

        .bf-docs { display: grid; grid-template-columns: minmax(0,1.25fr) minmax(0,1fr); align-items: end; gap: .8rem; }
        .bf-bubble {
          grid-column: 1 / -1; justify-self: start; max-width: 22rem; padding: .7rem .95rem;
          border-radius: 1rem 1rem 1rem .25rem; background: #DDF7E3; color: #14351F; font-size: .86rem; line-height: 1.4;
        }
        .bf-price {
          grid-column: 1 / -1; padding: .9rem 1rem; border-radius: .9rem; color: #FFFFFF;
          background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.22);
        }
        .bf-price p { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .1rem .6rem; }
        .bf-price p:first-child span { color: rgba(255,255,255,0.85); }
        .bf-gauge { position: relative; height: 8px; margin: 2.3rem 0 .5rem; border-radius: 4px; background: rgba(255,255,255,0.25); }
        .bf-gauge i { position: absolute; left: 33%; right: 33%; top: 0; bottom: 0; border-radius: 4px; background: #86EFAC; }
        .bf-gauge em {
          position: absolute; left: 50%; bottom: 14px; transform: translateX(-50%); white-space: nowrap;
          padding: .2rem .6rem; border-radius: 999px; background: #FFFFFF; color: #17337C;
          font-style: normal; font-size: .76rem; font-weight: 700;
        }
        .bf-gauge em::after {
          content: ""; position: absolute; left: 50%; top: calc(100% + 3px); width: 14px; height: 14px;
          transform: translateX(-50%); border-radius: 50%; background: #FFFFFF; border: 3px solid #17337C;
        }
        .bf-price .bf-scale { font-size: .74rem; color: rgba(255,255,255,0.85); }
        .bf-main .bf-desc strong { color: #FFFFFF; }
        .bf-doc { background: #FFFFFF; border-radius: .9rem; padding: .95rem; min-width: 0; }
        .bf-doc-top { display: flex; align-items: center; justify-content: space-between; gap: .4rem; }
        .bf-doc-top b { font-size: .95rem; }
        .bf-ok {
          display: inline-flex; align-items: center; gap: .25rem; padding: .2rem .5rem; border-radius: 999px;
          background: #DCFCE7; color: #166534; font-size: .72rem; font-weight: 700;
        }
        .bf-doc-job { margin: .55rem 0 .35rem; font-weight: 600; color: #2455D6; line-height: 1.3; }
        .bf-line {
          display: flex; align-items: center; justify-content: space-between; gap: .5rem;
          padding: .42rem 0; border-top: 1px solid rgba(27,42,74,0.08); color: rgba(var(--text-rgb),0.75); line-height: 1.3;
        }
        .bf-line i { flex-shrink: 0; height: 6px; border-radius: 3px; background: rgba(36,85,214,0.2); }

        .bf-stack { display: flex; flex-direction: column; gap: .45rem; }
        .bf-row {
          display: flex; align-items: center; gap: .5rem; padding: .5rem .65rem; border-radius: .7rem;
          background: #F1F5FE; font-weight: 600;
        }
        .bf-row svg { flex-shrink: 0; color: #2455D6; }
        .bf-row em { margin-left: auto; font-style: normal; font-size: .7rem; color: rgba(var(--text-rgb),0.62); }
        .bf-row-ok { background: #E7F9ED; color: #166534; }
        .bf-row-ok svg { color: #166534; }

        .bf-day { display: grid; grid-template-columns: 1.9rem minmax(0,1fr); align-items: center; gap: .4rem; }
        .bf-day b { font-size: .74rem; color: rgba(var(--text-rgb),0.62); }
        .bf-day > span {
          padding: .5rem .6rem; border-radius: .7rem; background: #F1F5FE; font-weight: 600; line-height: 1.25;
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .1rem .4rem;
        }
        .bf-day .is-on { background: #2455D6; color: #FFFFFF; }
        .bf-day em { font-style: normal; font-size: .7rem; font-weight: 600; }

        .bf-curve { background: #F5F8FF; border-radius: .9rem; padding: .7rem .7rem .55rem; }
        .bf-curve svg { display: block; width: 100%; height: 84px; }
        .bf-curve p { position: relative; height: 1.1rem; margin-top: .3rem; font-size: .72rem; font-weight: 600; color: rgba(var(--text-rgb),0.65); }
        .bf-curve p span { position: absolute; right: 39%; }
        .bf-curve p span + span { right: 0; color: #2455D6; }
        .bf-accounts { display: flex; flex-wrap: wrap; gap: .35rem; margin-top: .55rem; }
        .bf-accounts span { padding: .28rem .55rem; border-radius: .5rem; background: #F1F5FE; font-size: .74rem; }
        .bf-accounts b { color: #2455D6; }

        .bf-pay { display: flex; flex-direction: column; gap: .45rem; }
        .bf-slip {
          display: flex; align-items: center; gap: .6rem; padding: .7rem .8rem; border-radius: .8rem;
          background: #F5F8FF; border: 1px solid rgba(36,85,214,0.12);
        }
        .bf-slip b { flex: 1; min-width: 0; font-size: .74rem; font-weight: 600; color: rgba(var(--text-rgb),0.66); line-height: 1.3; }
        .bf-slip s { white-space: nowrap; font-size: 1rem; font-weight: 600; color: rgba(var(--text-rgb),0.6); text-decoration-color: #DC2626; text-decoration-thickness: 2px; }
        .bf-slip span { font-family: var(--font-nunito); font-size: 1.15rem; font-weight: 800; color: #166534; }
        .bf-desc strong { font-weight: 700; color: var(--text); }

        .bf-proof { display: flex; flex-direction: column; gap: .65rem; }
        .bf-photos { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; }
        .bf-photo {
          position: relative; height: 78px; border-radius: .8rem; display: grid; place-items: center;
          background: #E6EAF2; color: rgba(27,42,74,0.4);
        }
        .bf-photo.is-after { background: #DCE8FF; color: #2455D6; }
        .bf-photo span {
          position: absolute; left: .4rem; bottom: .4rem; padding: .1rem .42rem; border-radius: .4rem;
          background: #FFFFFF; color: var(--text); font-size: .7rem; font-weight: 700;
        }
        .bf-checks { list-style: none; display: flex; flex-wrap: wrap; gap: .3rem .8rem; }
        .bf-checks li { display: inline-flex; align-items: center; gap: .3rem; font-weight: 600; }
        .bf-checks svg { color: #15803D; }

        /* Grande carte sur deux rangees : les documents prennent la place. */
        @media (min-width: 1021px) {
          .bf-docs { font-size: .9rem; gap: 1rem; }
          .bf-bubble { font-size: 1rem; padding: .95rem 1.2rem; max-width: 25rem; }
          .bf-doc { padding: 1.25rem; }
          .bf-doc-top b { font-size: 1.1rem; }
          .bf-doc-job { margin: .8rem 0 .6rem; }
          .bf-line { padding: .68rem 0; }
        }
        @media (max-width: 1020px) {
          .bf-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
          .bf-main { grid-row: auto; }
        }
        @media (max-width: 640px) {
          .bf-grid { grid-template-columns: minmax(0,1fr); gap: .8rem; }
          .bf-main, .bf-wide { grid-column: auto; }
          .bf-wide { display: flex; align-items: stretch; }
          .bf-card { padding: 1.25rem; }
          .bf-trades { display: grid; grid-template-columns: 1fr 1fr; }
          .bf-trade { justify-content: center; padding: 0 .5rem; }
          .bf-docs { grid-template-columns: minmax(0,1fr); }
          .bf-doc-b { margin-left: 1.5rem; }
          .bf-doc { box-shadow: 0 6px 16px -8px rgba(10,25,70,0.5); }
        }
        @media (prefers-reduced-motion: reduce) { .bf-art[class] { animation: none; } }
      `}</style>
    </section>
  );
}
