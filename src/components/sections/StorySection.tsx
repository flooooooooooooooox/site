"use client";
import SectionTag from "@/components/ui/SectionTag";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import {
  BellRing, CalendarClock, Camera, ChevronDown, FileText, Landmark, Mic, PenLine, PhoneIncoming, QrCode, Receipt,
  ReceiptText, RefreshCw, TrendingUp, Truck, Wallet, type LucideIcon,
} from "lucide-react";
import { FRAMES } from "@/components/ui/storyFrames";
import { METIERS } from "@/lib/bento-metiers";
import { parcoursDe, type Vue } from "@/lib/parcours-metiers";

const ICONS: Record<Vue, LucideIcon> = {
  vocal: Mic, signature: PenLine, planning: CalendarClock, chantier: CalendarClock, factures: Receipt,
  declarations: Landmark, depot: TrendingUp, pointage: QrCode, ticket: ReceiptText, achats: Truck, paie: FileText,
  appel: PhoneIncoming, preuve: Camera, mensuel: RefreshCw, relance: BellRing, reste: Wallet,
};

/**
 * La chaine, montree plutot que racontee.
 *
 * Six cartes identiques empilees se lisaient comme une notice : tout etait
 * visible d'un coup et rien ne se transformait. Ici le panneau de droite reste
 * a l'ecran et change de vue a chaque etape, pendant que l'etape lue s'allume
 * et que les autres s'effacent — on voit la machine tourner au lieu de lire
 * qu'elle tourne.
 *
 * Cout : le fondu entre deux vues est une opacity sur un calque promu, les
 * etapes ne bougent qu'en transform. Rien ne s'anime a l'arret.
 *
 * Les etapes suivent le metier choisi dans le bento (voir parcours-metiers).
 *
 * Sur mobile il n'y a pas de panneau collant : chaque etape porte sa propre
 * vue, au-dessus de son texte.
 */
export default function StorySection({ metier, onMetier }: { metier: string; onMetier: (key: string) => void }) {
  const { titre, sous, etapes, note } = parcoursDe(metier);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 65%", "end 85%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(etapes.length - 1, Math.max(0, Math.floor(v * etapes.length)));
    setActive((prev) => (prev === i ? prev : i));
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="comment-ca-marche" className="story">
      {/* Le bloc bleu nuit : un aplat, une lueur, le nuage du logo en points.
          Il est peint a part, car un overflow sur la section casserait le
          panneau collant. */}
      <div className="story-bg" aria-hidden><span className="story-dots" /></div>

      <div className="story-wrap">

        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "clamp(2rem,5vw,3.5rem)" }}
        >
          <SectionTag sombre>Comment ça marche</SectionTag>
          <h2 className="story-h2">{titre}</h2>
          <p className="story-sub">{sous}</p>
          <label className="story-metier">
            <span>Les étapes pour</span>
            <i><select value={metier} onChange={(e) => onMetier(e.target.value)}>
              {METIERS.map((m) => <option key={m.key} value={m.key}>{m.label}</option>)}
            </select>
            <ChevronDown size={17} aria-hidden /></i>
          </label>
        </motion.div>

        {/* Scene : les etapes a gauche, la vue qui change a droite */}
        <div ref={stageRef} className="story-stage">

          {/* Colonne des etapes */}
          <div className="story-steps">
            {/* Le fil et sa progression */}
            <div className="story-rail" aria-hidden>
              <div className="story-rail-track" />
              <motion.div className="story-rail-fill" style={{ height: lineHeight }} />
            </div>

            {etapes.map((step, i) => {
              const Icon = ICONS[step.vue];
              const Frame = FRAMES[step.vue];
              const on = i === active;
              return (
                <div key={i} className={`story-step${on ? " is-on" : ""}`}>
                  <span className="story-dot" aria-hidden>{i + 1}</span>

                  <div className="story-step-body">
                    <span className="story-tag">
                      <Icon size={13} strokeWidth={2} aria-hidden />
                      Étape {i + 1}
                    </span>
                    <h3 className="story-title">{step.title}</h3>
                    <p className="story-desc">{step.desc}</p>

                    {/* Sur mobile, chaque etape porte sa propre vue */}
                    <div className="story-frame-inline" aria-hidden={false}>
                      <Frame />
                    </div>
                  </div>
                </div>
              );
            })}
            {note && <p className="story-note"><Mic size={17} aria-hidden />{note}</p>}
          </div>

          {/* Panneau colle : la pile change, le cadre reste */}
          <div className="story-panel-col">
            <div className="story-panel">
              {/* La pile : l'etape lue est devant et droite, les precedentes
                  reculent et s'inclinent derriere, la suivante attend en bas.
                  Quatre calques au plus restent composes — au-dela on ne voit
                  plus rien et chaque calque coute. */}
              <div className="story-deck">
                {etapes.map((step, i) => {
                  const Frame = FRAMES[step.vue];
                  const d = active - i;
                  const future = d < 0;
                  const visible = d >= 0 && d <= 2;
                  return (
                    <div
                      key={i}
                      className="story-win"
                      aria-hidden={i !== active}
                      style={{
                        zIndex: 10 - Math.max(d, 0),
                        opacity: visible ? 1 - d * 0.34 : 0,
                        transform: future
                          ? "translate3d(0, 20%, -40px) rotateX(16deg) scale(.95)"
                          : `translate3d(0, ${-d * 12}%, ${-d * 52}px) rotateX(${d === 0 ? 6 : 15}deg) scale(${1 - d * 0.028})`,
                      }}
                    >
                      <div className="story-win-bar">
                        <span className="story-win-dot" />
                        <span className="story-win-dot" />
                        <span className="story-win-dot" />
                        <span className="story-win-name">Étape {i + 1} — Cirrion</span>
                      </div>
                      <div className="story-win-body">
                        <Frame />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="story-panel-foot">
                <span className="story-panel-count">
                  {String(active + 1).padStart(2, "0")} <span>/ {String(etapes.length).padStart(2, "0")}</span>
                </span>
                <span className="story-panel-label">{etapes[active].title}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .story { position: relative; padding: clamp(4rem,8vw,6.5rem) 0 clamp(3.5rem,7vw,5.5rem); margin: 1rem clamp(10px,2vw,28px) 0; scroll-margin-top: 4.5rem; }
        .story-wrap { max-width: 1150px; margin: 0 auto; padding: 0 clamp(18px,4.5vw,4rem); position: relative; z-index: 1; }
        .story-bg {
          position: absolute; inset: 0; overflow: hidden; border-radius: clamp(22px,2.6vw,34px); pointer-events: none;
          background:
            radial-gradient(ellipse 70% 420px at 50% 0, rgba(74,124,240,0.42), rgba(74,124,240,0) 100%),
            linear-gradient(180deg, #12275A 0%, #0E1F49 45%, #0B1938 100%);
        }
        /* Le nuage du logo, en trame de points, comme en haut de page. */
        .story-dots {
          position: absolute; right: -6%; top: 120px; width: min(980px, 92%); aspect-ratio: 421 / 287; opacity: .3;
          background: radial-gradient(circle, #7DA2FF 1.25px, transparent 1.6px) 0 0 / 7px 7px;
          -webkit-mask: url(/logo-cirrion.png) center / contain no-repeat;
          mask: url(/logo-cirrion.png) center / contain no-repeat;
        }
        .story-h2 {
          font-family: var(--font-nunito); font-weight: 800; font-size: clamp(1.9rem,4vw,2.9rem);
          color: #FFFFFF; line-height: 1.15; letter-spacing: -.02em; text-wrap: balance;
        }
        .story-sub { max-width: 34rem; margin: .9rem auto 0; color: #C3D1F0; font-size: 1.02rem; line-height: 1.55; text-wrap: balance; }
        .story-metier {
          position: relative; display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .4rem .6rem; margin-top: 1.4rem;
          color: #C3D1F0; font-size: .94rem;
        }
        /* 16px au moins : en dessous, l'iPhone zoome au toucher. */
        .story-metier select {
          appearance: none; -webkit-appearance: none; cursor: pointer; min-height: 44px; max-width: 13.5rem;
          padding: 0 2.5rem 0 1.1rem; border-radius: 999px; border: 1px solid rgba(143,176,255,0.45);
          background: rgba(143,176,255,0.14); color: #FFFFFF; font: inherit; font-size: 16px; font-weight: 600;
          text-overflow: ellipsis;
        }
        .story-metier select:hover { border-color: #8FB0FF; }
        .story-metier select:focus-visible { outline: 3px solid rgba(143,176,255,0.6); outline-offset: 2px; }
        .story-metier option { color: #1B2A4A; background: #FFFFFF; }
        .story-metier span { white-space: nowrap; }
        .story-metier i { position: relative; display: inline-flex; align-items: center; font-style: normal; }
        .story-metier svg { position: absolute; right: .95rem; color: #FFFFFF; pointer-events: none; }

        .story-stage {
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
          gap: clamp(2rem, 5vw, 4rem);
          /* Pas de align-items: start — la colonne de droite doit faire toute
             la hauteur de la rangee, sinon le panneau colle n'a aucune course
             et sort de l'ecran des la premiere etape. */
        }

        /* --- Les etapes --- */
        .story-steps { position: relative; padding-left: 2.6rem; }
        .story-rail { position: absolute; left: 13px; top: 18px; bottom: 18px; width: 2px; }
        .story-rail-track { position: absolute; inset: 0; background: rgba(143,176,255,0.22); border-radius: 2px; }
        .story-rail-fill {
          position: absolute; left: 0; top: 0; width: 100%;
          background: #8FB0FF;
          border-radius: 2px;
        }

        .story-step { position: relative; padding: 1.1rem 0 2.6rem; }
        .story-step:last-of-type { padding-bottom: 0; }

        .story-dot {
          position: absolute; left: -2.6rem; top: 1.25rem;
          width: 28px; height: 28px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: .78rem; font-weight: 800; font-family: var(--font-nunito);
          color: #B9C9EE;
          background: #1A3069;
          border: 2px solid rgba(143,176,255,0.3);
          transition: background .35s ease, color .35s ease, border-color .35s ease, transform .35s cubic-bezier(.2,.7,.3,1);
          will-change: transform;
        }
        .story-step.is-on .story-dot {
          background: #FFFFFF; color: #1B45B4;
          border-color: #8FB0FF;
          transform: scale(1.14);
        }

        /* Les etapes non lues s'effacent : une seule chose a lire a la fois. */
        .story-step-body {
          opacity: .5;
          transform: translateX(-4px);
          transition: opacity .4s ease, transform .4s cubic-bezier(.2,.7,.3,1);
          will-change: opacity, transform;
        }
        .story-step.is-on .story-step-body { opacity: 1; transform: none; }

        .story-tag {
          display: inline-flex; align-items: center; gap: .4rem;
          font-size: .72rem; font-weight: 700; letter-spacing: .09em; text-transform: uppercase;
          color: #BFD1FF;
          background: rgba(143,176,255,0.13);
          border: 1px solid rgba(143,176,255,0.28);
          border-radius: 100px; padding: .22rem .7rem; margin-bottom: .65rem;
        }
        .story-title {
          font-family: var(--font-nunito); font-weight: 800;
          font-size: clamp(1.15rem, 2.2vw, 1.35rem); color: #FFFFFF;
          line-height: 1.3; margin-bottom: .5rem;
        }
        .story-desc { color: #C3D1F0; font-size: .97rem; line-height: 1.65; }
        .story-note {
          display: flex; align-items: flex-start; gap: .65rem; margin: 1.8rem 0 0; padding: .95rem 1.1rem;
          border-radius: 14px; border: 1px solid rgba(143,176,255,0.28); background: rgba(143,176,255,0.1);
          color: #E4ECFF; font-size: .94rem; line-height: 1.5;
        }
        .story-note svg { flex-shrink: 0; margin-top: .15rem; color: #8FB0FF; }

        /* --- Le panneau colle --- */
        /* Le collant porte sur le panneau, pas sur la colonne : une colonne
           etiree a la hauteur de la rangee est deja immobile. */
        /* Le panneau fait une hauteur d'ecran et centre son contenu : la pile
           est au milieu du regard sans qu'aucun transform ne la fasse sortir
           de la scene. Un translateY(-50%) la faisait deborder par le haut et
           recouvrir le titre de la section.
           Et plus de boite : les fenetres flottent sur le ciel de la page, ce
           qui est tout l'effet recherche. */
        .story-panel {
          position: sticky;
          top: 4.5rem;
          height: calc(100vh - 7rem);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        /* --- La pile en perspective --- */
        .story-deck {
          position: relative;
          aspect-ratio: 1;
          max-height: 62vh;
          width: 100%;
          max-width: 62vh;
          margin-inline: auto;
          /* Les fenetres passees remontent : sans cette marge, le panneau les
             rogne et la pile ne se voit plus. */
          perspective: 1000px;
          perspective-origin: 50% 36%;
          transform-style: preserve-3d;
        }
        .story-win {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          border-radius: 1rem;
          overflow: hidden;
          background: #FFFFFF;
          border: 1px solid rgba(27,42,74,0.1);
          box-shadow: 0 30px 60px -24px rgba(3,10,30,0.7);
          transform-origin: 50% 100%;
          transition: transform .62s cubic-bezier(.22,.68,.26,1), opacity .45s ease;
          will-change: transform, opacity;
          backface-visibility: hidden;
        }
        /* Barre de fenetre : ce qui fait lire le dessin comme un ecran. */
        .story-win-bar {
          display: flex; align-items: center; gap: .32rem;
          padding: .55rem .8rem;
          background: #F3F6FC;
          border-bottom: 1px solid rgba(27,42,74,0.07);
          flex-shrink: 0;
        }
        .story-win-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: rgba(27,42,74,0.14);
        }
        .story-win-dot:first-child { background: rgba(245,84,79,0.5); }
        .story-win-dot:nth-child(2) { background: rgba(245,184,79,0.55); }
        .story-win-dot:nth-child(3) { background: rgba(54,194,122,0.5); }
        .story-win-name {
          margin-left: .55rem;
          font-size: .66rem; font-weight: 700; letter-spacing: .05em;
          color: rgba(27,42,74,0.35); text-transform: uppercase;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .story-win-body { flex: 1; min-height: 0; padding: .5rem; }
        .story-win-body > svg { display: block; width: 100%; height: 100%; }

        .story-panel-foot {
          position: relative; z-index: 20;
          display: flex; align-items: baseline; gap: .7rem;
          margin-top: 1.6rem; padding-top: .9rem;
          border-top: 1px solid rgba(143,176,255,0.25);
        }
        .story-panel-count {
          font-family: var(--font-nunito); font-weight: 900; font-size: 1.1rem;
          color: #FFFFFF; letter-spacing: -.02em;
        }
        .story-panel-count span { color: #9FB4E4; font-size: .8rem; font-weight: 700; }
        .story-panel-label {
          color: #C3D1F0; font-size: .88rem; font-weight: 600;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }

        /* La vue inline n'existe que sur mobile. */
        .story-frame-inline { display: none; }

        @media (max-width: 900px) {
          .story-dots { right: auto; left: 50%; top: 60px; width: 150%; transform: translateX(-50%); opacity: .22; }
          .story-stage { grid-template-columns: 1fr; }
          .story-panel-col { display: none; }
          .story-steps { padding-left: 2.3rem; }
          .story-dot { left: -2.3rem; }
          .story-step-body { opacity: 1; transform: none; }
          .story-frame-inline {
            display: block;
            margin-top: 1.1rem;
            border-radius: 1rem;
            border: 1px solid rgba(27,42,74,0.1);
            background: #FFFFFF;
            box-shadow: 0 14px 30px -22px rgba(27,42,74,0.4);
            overflow: hidden;
            max-width: 22rem;
          }
          /* Meme barre de fenetre que sur la pile : un seul langage visuel. */
          .story-frame-inline::before {
            content: "";
            display: block;
            height: 26px;
            background:
              radial-gradient(circle at 16px 13px, rgba(245,84,79,.5) 4px, transparent 4.5px),
              radial-gradient(circle at 32px 13px, rgba(245,184,79,.55) 4px, transparent 4.5px),
              radial-gradient(circle at 48px 13px, rgba(54,194,122,.5) 4px, transparent 4.5px),
              #F3F6FC;
            border-bottom: 1px solid rgba(27,42,74,0.07);
          }
          .story-frame-inline > svg { display: block; width: 100%; padding: .6rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .story-dot, .story-step-body, .story-win { transition: none !important; }
        }
      `}</style>
    </section>
  );
}
