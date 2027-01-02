"use client";
import SectionTag from "@/components/ui/SectionTag";
import ChoixMetier, { METIER_ICONS } from "@/components/ui/ChoixMetier";
import {
  Bell, Calculator, CalendarDays, Camera, Check, FileText, FolderOpen, Mail, Wallet, type LucideIcon,
} from "lucide-react";
import { CourbeJeu, DevisJeu, PhotosJeu, PlanningJeu, RelancesJeu } from "@/components/ui/bentoJeux";
import { METIERS, ordreCartes, type Carte } from "@/lib/bento-metiers";

/**
 * Six benefices, avant « Comment ca marche » : le visiteur comprend d'abord ce
 * qu'il y gagne, puis comment ca tourne.
 *
 * Chaque carte montre un bout de document plutot qu'une icone. Le metier choisi
 * change les exemples. Ce sont des exemples : aucun montant, aucun nom de client.
 *
 * Rien ne s'anime au defilement. Les cartes repondent a la souris : une lumiere
 * suit le pointeur, et chaque dessin se manipule (voir bentoJeux).
 */

/** La lumiere de la carte suit la souris. */
const eclairer = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** Place de chaque carte dans la grille, dans l'ordre d'affichage. */
const SLOTS = {
  devis: ["bf-main", "", "", "bf-wide", "bf-wide", "bf-wide"],
  equipe: ["bf-main", "bf-wide", "bf-wide", "bf-wide", "", ""],
};

function Head({ Icon, title, children }: { Icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <div className="bf-text">
      <span className="bf-icon"><Icon size={19} strokeWidth={2} aria-hidden /></span>
      <h3 className="bf-title">{title}</h3>
      <p className="bf-desc">{children}</p>
    </div>
  );
}

export default function BenefitsBento({ metier: key, onMetier: setKey }: { metier: string; onMetier: (key: string) => void }) {
  const t = METIERS.find((m) => m.key === key) ?? METIERS[0];
  const TradeIcon = METIER_ICONS[t.key];
  const equipe = t.profil === "equipe";

  const cards: Record<Carte, React.ReactNode> = {
      devis: (
        <>
            <Head Icon={FileText} title="Devis et factures en quelques minutes">
              Votre client demande {t.ask}&nbsp;: <strong>l&apos;aide au chiffrage</strong> vous guide pour
              fixer le bon prix, au marché actuel. Le devis part, la facture suit quand le travail est
              fait, et fini les soirées à rattraper la paperasse.
            </Head>
            <DevisJeu key={key} t={t} />
        </>
      ),
      relances: (
        <>
            <Head Icon={Bell} title="Relances automatiques">
              <strong>{t.retard}</strong>{" "}
              Devis pas encore signés et factures impayées sont relancés tout
              seuls, au bon moment, sans courir après vos clients.
            </Head>
            <RelancesJeu key={key} />
        </>
      ),
      planning: (
        <>
            <Head Icon={CalendarDays} title={equipe ? "Planning et pointage de vos équipes" : "Planning et pointage"}>
              <strong>{t.imprevu}</strong>{" "}
              {equipe ? (
                <>{t.team}{" "}pointent à l&apos;arrivée et au départ, et vous savez qui est sur place. Les heures
                pointées servent directement à préparer la paie.</>
              ) : (
                <>{t.team}{" "}ont leur planning à jour et vous savez qui est sur place, sans appels dans tous
                les sens.</>
              )}
            </Head>
            <PlanningJeu key={key} t={t} equipe={equipe} />
        </>
      ),
      compta: (
        <>
            <Head Icon={Calculator} title="Comptabilité et trésorerie sous contrôle">
              <strong>{t.argent}</strong>{" "}
              Vous voyez ce qui rentre, ce qui sort, et les prochaines semaines
              à l&apos;avance. Votre comptable, ou notre cabinet partenaire, reçoit l&apos;export prêt, avec les
              bons numéros de compte et zéro ressaisie.
            </Head>
            <CourbeJeu />
        </>
      ),
      paie: (
        <>
            <Head Icon={Wallet} title="Paie et DSN sans y penser">
              <strong>{t.paie}</strong>{" "}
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
        </>
      ),
      photos: (
        <>
            <Head Icon={Camera} title={t.chantier ? "Suivi de chantier en photos" : "Travail suivi en photos"}>
              <strong>{t.litige}</strong>{" "}
              {`La checklist et toutes les photos prises montrent ${t.proof}. `}
              {t.interne
                ? "Vous les retrouvez dans votre espace, ou vous les recevez directement sur Gmail."
                : "Votre client les retrouve dans son espace client, ou les reçoit directement sur Gmail."}
            </Head>
            <div key={key} className="bf-art bf-proof" aria-hidden>
              <PhotosJeu Icon={TradeIcon} />
              <ul className="bf-checks">
                {t.checks.map((c) => <li key={c}><Check size={13} strokeWidth={3} />{c}</li>)}
              </ul>
              <div className="bf-send">
                <span><FolderOpen size={15} />{t.interne ? "Votre espace" : "Espace client"}</span>
                <span><Mail size={15} />Gmail</span>
              </div>
            </div>
        </>
      ),
    };

  return (
    <section id="avantages" className="bf">
      <div className="bf-wrap">
        <div className="bf-head">
          <SectionTag>Ce que vous y gagnez</SectionTag>
          <h2 className="bf-h2">Moins de bureau, <span>plus de temps pour votre métier</span></h2>
          <p className="bf-sub">Choisissez votre métier : vos problèmes de tous les jours, et ce que Cirrion y change.</p>
          <ChoixMetier metier={key} onMetier={setKey} />
        </div>

        <p className="bf-pb" aria-live="polite">
          <TradeIcon size={24} strokeWidth={1.9} aria-hidden />
          <span><b>{t.label}</b>{t.probleme}</span>
        </p>

        {/* L'ordre et la taille des cartes suivent le metier. */}
        <div className="bf-grid">
          {ordreCartes(t).map((c, i) => (
            <article key={c} onPointerMove={eclairer} className={`bf-card ${SLOTS[equipe ? "equipe" : "devis"][i]}`}>{cards[c]}</article>
          ))}
        </div>
      </div>

      <style>{`
        .bf { position: relative; z-index: 2; padding: clamp(3rem,7vw,5.5rem) 0 clamp(2rem,5vw,3.5rem); scroll-margin-top: 4rem; }
        .bf-wrap { max-width: 1180px; margin: 0 auto; padding: 0 clamp(16px,4vw,3rem); }
        .bf-head { text-align: center; margin-bottom: clamp(1.6rem,3.5vw,2.4rem); }
        .bf-h2 {
          font-family: var(--font-nunito); font-weight: 900; font-size: clamp(1.9rem,4vw,2.8rem);
          color: var(--text); line-height: 1.15; text-wrap: balance;
        }
        .bf-h2 span { color: #2455D6; display: block; }
        .bf-sub { margin-top: .8rem; color: rgba(var(--text-rgb),0.66); font-size: 1rem; line-height: 1.55; }
        .bf-pb {
          display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; padding: 1.1rem 1.4rem;
          border-radius: 1.4rem; background: rgba(36,85,214,0.08); color: #2455D6;
        }
        .bf-pb svg { flex-shrink: 0; }
        .bf-pb span { color: var(--text); font-size: 1.08rem; font-weight: 600; line-height: 1.4; text-wrap: pretty; }
        .bf-pb b { display: block; color: #2455D6; font-size: .82rem; font-weight: 700; }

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
        .bf-slip s { white-space: nowrap; font-size: 1rem; font-weight: 600; color: rgba(var(--text-rgb),0.6); text-decoration: none; position: relative; }
        .bf-slip s::after { content: ""; position: absolute; left: -2px; right: -2px; top: 52%; height: 2px; background: #DC2626; transform-origin: left; }
        .bf-slip span { font-family: var(--font-nunito); font-size: 1.15rem; font-weight: 800; color: #166534; }
        .bf-desc strong { font-weight: 700; color: var(--text); }

        .bf-proof { display: flex; flex-direction: column; gap: .65rem; }
        /* Avant et apres sont l'un sur l'autre ; --p dit ou passe la coupe. */
        .bf-photos { position: relative; height: 96px; border-radius: .8rem; overflow: hidden; --p: 50%; }
        .bf-photo {
          position: absolute; inset: 0; display: grid; place-items: center; color: rgba(27,42,74,0.42);
          background:
            radial-gradient(circle at 16% 34%, rgba(92,80,60,0.28) 0 5px, transparent 6px),
            radial-gradient(circle at 30% 70%, rgba(92,80,60,0.2) 0 8px, transparent 9px),
            radial-gradient(circle at 66% 28%, rgba(92,80,60,0.24) 0 6px, transparent 7px),
            radial-gradient(circle at 82% 62%, rgba(92,80,60,0.2) 0 9px, transparent 10px),
            #DFE3EA;
        }
        .bf-photo.is-after { background: linear-gradient(115deg, #DCE8FF 0 40%, #F1F6FF 40% 48%, #DCE8FF 48% 54%, #EAF1FF 54% 57%, #DCE8FF 57%); color: #2455D6; clip-path: inset(0 0 0 var(--p)); }
        .bf-photo span {
          position: absolute; left: .4rem; bottom: .4rem; padding: .1rem .42rem; border-radius: .4rem;
          background: #FFFFFF; color: var(--text); font-size: .7rem; font-weight: 700;
        }
        .bf-photo.is-after span { left: auto; right: .4rem; }
        .bf-poignee { position: absolute; top: 0; bottom: 0; left: var(--p); width: 2px; margin-left: -1px; background: #FFFFFF; }
        .bf-poignee b {
          position: absolute; left: 50%; top: .45rem; width: 24px; height: 24px; margin-left: -12px; border-radius: 50%;
          display: grid; place-items: center; background: #FFFFFF; color: #2455D6; box-shadow: 0 2px 8px rgba(27,42,74,0.25);
        }
        .bf-photos:not(.is-live) .is-after { transition: clip-path .35s ease; }
        .bf-photos:not(.is-live) .bf-poignee { transition: left .35s ease; }
        .bf-checks { list-style: none; display: flex; flex-wrap: wrap; gap: .3rem .8rem; }
        .bf-checks li { display: inline-flex; align-items: center; gap: .3rem; font-weight: 600; }
        .bf-checks svg { color: #15803D; }

        .bf-send { display: flex; flex-wrap: wrap; gap: .4rem; }
        .bf-send span {
          flex: 1 1 auto; display: inline-flex; align-items: center; justify-content: center; gap: .4rem;
          padding: .5rem .6rem; border-radius: .7rem; background: #F1F5FE; font-weight: 600; white-space: nowrap;
        }
        .bf-send svg { flex-shrink: 0; color: #2455D6; }

        /* --- Ce qui repond a la souris --- */
        .bf-card { position: relative; transition: border-color .25s ease, box-shadow .25s ease; }
        .bf-card > * { position: relative; }
        .bf-card::before {
          content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s ease;
          background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 0), rgba(36,85,214,0.13), transparent 72%);
        }
        .bf-main::before { background: radial-gradient(340px circle at var(--mx, 50%) var(--my, 0), rgba(150,185,255,0.34), transparent 72%); }
        /* Glisser de cote regle le dessin, glisser de haut en bas fait defiler la page. */
        .bf-drag { touch-action: pan-y; cursor: ew-resize; user-select: none; -webkit-user-select: none; }

        .bf-gauge:not(.is-live) em { transition: left .35s ease; }
        .bf-gauge em { transition: background-color .2s ease; }
        .bf .bf-gauge.is-off em { background: #FFE2B8; color: #7A3E00; }
        .bf-scale span { transition: opacity .2s ease; }
        .bf-gauge.is-live + .bf-scale span { opacity: .6; }
        .bf-gauge.is-live + .bf-scale .is-zone { opacity: 1; font-weight: 700; }
        .bf-ok { transition: background-color .2s ease, color .2s ease; }
        .bf-ok.is-non { background: #FFE9CC; color: #7A3E00; }

        .bf-row, .bf-day > span { transition: background-color .25s ease, color .25s ease; }
        .bf-relance { cursor: default; }
        .bf-row.is-envoi { background: #2455D6; color: #FFFFFF; }
        .bf-row.is-envoi svg { color: #FFFFFF; animation: bf-envoi .7s ease; }
        .bf-row-ok em { color: #166534; }
        .bf-row.is-pop { animation: bf-pop .4s ease; }
        .bf-day em { opacity: .7; }
        .bf-day .is-on em { opacity: 1; }
        @keyframes bf-envoi { 40% { transform: translateX(4px) rotate(-8deg); } }
        @keyframes bf-pop { 45% { transform: scale(1.045); } }

        .bf-plot { position: relative; }
        .bf-fil { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(36,85,214,0.5); }
        .bf-pt { position: absolute; width: 13px; height: 13px; margin: -6.5px 0 0 -6.5px; border-radius: 50%; background: #2455D6; border: 3px solid #FFFFFF; box-shadow: 0 1px 6px rgba(27,42,74,0.35); }
        .bf-curve p .bf-quand { right: auto; transform: translateX(-50%); color: #2455D6; white-space: nowrap; }

        @media (hover: hover) {
          .bf-card:hover { border-color: rgba(36,85,214,0.38); box-shadow: 0 14px 34px -20px rgba(27,42,74,0.45); }
          .bf-main:hover { border-color: transparent; }
          .bf-card:hover::before { opacity: 1; }
          .bf-accounts span, .bf-send span { transition: background-color .2s ease; }
          .bf-accounts span:hover, .bf-send span:hover { background: #DCE8FF; }
          /* Paie : le prix se barre, « Compris » arrive, puis les deux lignes. */
          .bf-card:hover .bf-slip s::after { animation: bf-barre .45s ease both; }
          .bf-card:hover .bf-slip span { animation: bf-arrive .35s .3s ease both; }
          .bf-card:hover .bf-pay .bf-row { animation: bf-arrive .35s .5s ease both; }
          .bf-card:hover .bf-pay .bf-row + .bf-row { animation-delay: .68s; }
        }
        @keyframes bf-barre { from { transform: scaleX(0); } }
        @keyframes bf-arrive { from { opacity: .15; transform: translateY(5px); } }

        /* La carte devis en petit format : la jauge et le devis suffisent. */
        .bf-wide .bf-docs { grid-template-columns: minmax(0,1fr); gap: .5rem; font-size: .8rem; }
        .bf-wide .bf-bubble, .bf-wide .bf-doc-b { display: none; }
        .bf-wide .bf-price { background: #F5F8FF; border-color: rgba(36,85,214,0.12); color: var(--text); padding: .75rem .85rem; }
        .bf-wide .bf-price p:first-child span, .bf-wide .bf-price .bf-scale { color: rgba(var(--text-rgb),0.68); }
        .bf-wide .bf-gauge { background: rgba(36,85,214,0.14); }
        .bf-wide .bf-gauge i { background: #4ADE80; }
        .bf-wide .bf-gauge em { background: #17337C; color: #FFFFFF; }
        .bf-wide .bf-doc { background: #F5F8FF; padding: .8rem .85rem; box-shadow: none; }
        .bf-wide .bf-doc-job { margin: .3rem 0 .4rem; }

        /* Le planning en grand format, pour les metiers d'equipe. */
        .bf-clock { display: flex; flex-direction: column; gap: .45rem; margin-top: .8rem; }
        .bf-clock > b { color: #FFFFFF; font-size: .9rem; }
        .bf-main .bf-day b { color: rgba(255,255,255,0.88); }
        .bf-main .bf-day > span { background: #FFFFFF; }
        .bf-main .bf-day .is-on { background: #BFD3FF; color: #17337C; }

        /* Grande carte sur deux rangees : les documents prennent la place. */
        @media (min-width: 1021px) {
          .bf-main .bf-stack { font-size: .95rem; gap: .6rem; }
          .bf-main .bf-day { grid-template-columns: 2.6rem minmax(0,1fr); }
          .bf-main .bf-day b { font-size: .88rem; }
          .bf-main .bf-day > span, .bf-main .bf-row { padding: .8rem 1rem; }
          .bf-main .bf-day em { font-size: .8rem; }
          .bf-main .bf-docs { font-size: .9rem; gap: 1rem; }
          .bf-main .bf-bubble { font-size: 1rem; padding: .95rem 1.2rem; max-width: 25rem; }
          .bf-main .bf-doc { padding: 1.25rem; }
          .bf-main .bf-doc-top b { font-size: 1.1rem; }
          .bf-main .bf-doc-job { margin: .8rem 0 .6rem; }
          .bf-main .bf-line { padding: .68rem 0; }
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
          .bf-docs { grid-template-columns: minmax(0,1fr); }
          .bf-doc-b { margin-left: 1.5rem; }
          .bf-doc { box-shadow: 0 6px 16px -8px rgba(10,25,70,0.5); }
        }
        @media (prefers-reduced-motion: reduce) { .bf-art[class], .bf-card, .bf-card *, .bf-card::before, .bf-card *::after { animation: none !important; transition: none !important; } }
      `}</style>
    </section>
  );
}
