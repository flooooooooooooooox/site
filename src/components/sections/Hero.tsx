import localFont from "next/font/local";
import Link from "next/link";
import { ArrowRight, FileCheck2, Mic } from "lucide-react";
import HeroCloudscape from "@/components/ui/HeroCloudscape";

// Police du mot "Cirrion" (Sora, licence OFL), avec les petites coupures du
// nuage du logo dans les lettres rondes. Reservee au grand titre.
const titre = localFont({ src: "../../fonts/cirrion-titre.woff2", weight: "800", display: "swap" });

// Haut de page : un titre, une phrase, deux boutons. Rien ne suit la souris, les
// boutons changent seulement de couleur au survol. Seule une lumiere lente
// passe dans les points du nuage.
const HERO_STYLES = `
.hr {
  position: relative; overflow: hidden; min-height: min(92vh, 860px);
  display: flex; align-items: center; justify-content: center;
  padding: clamp(6.5rem,14vh,8.5rem) 20px clamp(3.5rem,9vh,6rem);
}
/* Voile clair : le ciel reste visible sur les bords, le texte se lit au centre. */
.hr-veil {
  position: absolute; inset: 0; pointer-events: none;
  background:
    linear-gradient(180deg, rgba(239,244,254,0) 72%, #EFF4FE 100%),
    radial-gradient(ellipse 74% 78% at 50% 50%, rgba(247,250,255,0.97) 0%, rgba(247,250,255,0.93) 55%, rgba(247,250,255,0.5) 100%);
}
/* Le nuage du logo, en trame de points. */
.hr-dots {
  background: radial-gradient(circle, #2455D6 1.25px, transparent 1.6px) 0 0 / 7px 7px;
  -webkit-mask: url(/logo-cirrion.png) center / contain no-repeat;
  mask: url(/logo-cirrion.png) center / contain no-repeat;
}
.hr-cloud {
  position: absolute; left: 50%; top: 50%; width: min(1020px, 120vw); aspect-ratio: 421 / 287;
  transform: translate(-50%,-50%); pointer-events: none;
}
.hr-dots { position: absolute; inset: 0; opacity: .24; }
/* La lumiere : trois zones fixes (gauche, milieu, droite) qui s'allument l'une
   apres l'autre. Seule l'opacite est animee, rien n'est redessine. */
.hr-glow {
  position: absolute; inset: 0; opacity: 0; will-change: opacity;
  background: radial-gradient(circle, #1746D1 2.15px, transparent 2.5px) 0 0 / 7px 7px;
  -webkit-mask: url(/logo-cirrion.png) center / contain no-repeat, radial-gradient(ellipse 42% 95% at var(--x) 50%, #000 0%, rgba(0,0,0,.85) 35%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask: url(/logo-cirrion.png) center / contain no-repeat, radial-gradient(ellipse 42% 95% at var(--x) 50%, #000 0%, rgba(0,0,0,.85) 35%, transparent 100%);
  mask-composite: intersect;
  animation: hrGlow 12s ease-in-out infinite both;
}
@keyframes hrGlow { 0%, 66%, 100% { opacity: 0; } 33% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .hr-glow { animation: none; } }
.hr-frame {
  position: absolute; top: 0; bottom: 0; left: 50%; width: min(1180px, calc(100% - 40px));
  transform: translateX(-50%); pointer-events: none;
  border: solid rgba(36,85,214,0.13); border-width: 0 1px;
}
.hr-in {
  background: radial-gradient(ellipse 50% 50% at 50% 58%, rgba(248,251,255,0.88) 0%, rgba(248,251,255,0.7) 60%, rgba(248,251,255,0) 100%);
  position: relative; width: 100%; max-width: 1120px; text-align: center; }
.hr-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: .7rem; margin-bottom: clamp(1.5rem,3.5vh,2.2rem); }
.hr-tag {
  display: inline-flex; align-items: center; gap: .5rem; min-height: 38px; padding: .4rem 1.1rem;
  border-radius: 10px; border: 1px solid rgba(27,42,74,0.14); background: #FFFFFF;
  color: #1B2A4A; font-size: .88rem; font-weight: 600; line-height: 1.25;
}
.hr-tag svg { color: #2455D6; flex-shrink: 0; }
.hr-tag-fr {
  padding-inline: 1.5rem;
  background: linear-gradient(90deg, #A9BDF3 0 33.33%, #FFFFFF 33.33% 66.66%, #F7B1B4 66.66% 100%);
}
.hr-h1 {
  font-weight: 800; color: #1B2A4A;
  font-size: clamp(3rem, 6.6vw, 5.9rem); line-height: 1.06; letter-spacing: -.025em; text-wrap: balance;
}
.hr-h1 span { display: block; color: #2455D6; }
/* Un fond clair fondu sous les petits textes : les points ne les genent pas. */
.hr-p { background: radial-gradient(closest-side, rgba(248,251,255,0.94) 55%, rgba(248,251,255,0)); max-width: 43rem; margin: clamp(1.2rem,2.6vh,1.6rem) auto 0; color: #42527A; font-size: clamp(1.02rem,1.3vw,1.16rem); line-height: 1.6; text-wrap: balance; }
.hr-p span { display: block; text-wrap: balance; }
.hr-cta { display: flex; flex-wrap: wrap; justify-content: center; gap: .8rem; margin-top: clamp(1.6rem,3.6vh,2.2rem); }
.hr-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: .6rem; min-height: 52px; padding: 0 1.6rem;
  border-radius: 999px; font-size: .98rem; font-weight: 600; text-decoration: none;
  transition: background-color .2s ease, border-color .2s ease;
}
.hr-btn-main { background: #2455D6; color: #FFFFFF; border: 1px solid #2455D6; padding-right: .6rem; }
.hr-btn-main i { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: rgba(255,255,255,0.18); }
.hr-btn-main:hover { background: #1B45B4; border-color: #1B45B4; }
.hr-btn-alt { background: #FFFFFF; color: #1B2A4A; border: 1px solid rgba(27,42,74,0.18); }
.hr-btn-alt:hover { background: #EDF3FF; border-color: rgba(36,85,214,0.45); }
.hr-voice {
  display: inline-flex; align-items: center; gap: .5rem; min-height: 44px; margin-top: .9rem; padding: 0 1.1rem;
  border-radius: 999px; background: rgba(248,251,255,0.9);
  color: #2455D6; font-size: .94rem; text-decoration: none;
}
.hr-voice svg { flex-shrink: 0; }
.hr-voice span { text-decoration: underline; text-decoration-color: rgba(36,85,214,0.35); text-underline-offset: 4px; }
.hr-voice:hover span { text-decoration-color: #2455D6; }
.hr-btn:focus-visible, .hr-voice:focus-visible { outline: 3px solid rgba(36,85,214,0.45); outline-offset: 3px; }

@media (max-width: 768px) {
  .hr { min-height: 0; padding-top: 6.6rem; padding-bottom: 3.5rem; }
  .hr-frame { display: none; }
  .hr-cloud { width: 150vw; top: 42%; }
  .hr-h1 { font-size: clamp(2.4rem, 13vw, 4.6rem); }
  .hr-tag { min-height: 34px; padding-block: .3rem; font-size: .82rem; }
  .hr-tag { text-wrap: balance; }
  .hr-btn { width: 100%; max-width: 24rem; }
  .hr-btn-main { position: relative; padding-right: 1.6rem; }
  .hr-btn-main i { position: absolute; right: 8px; }
}
`;

export default function Hero() {
  return (
    <section className="hr">
      <style>{HERO_STYLES}</style>
      <HeroCloudscape />
      <div className="hr-veil" aria-hidden />
      <div className="hr-cloud" aria-hidden>
        <div className="hr-dots" />
        {["12%", "50%", "88%"].map((x, i) => (
          <div key={x} className="hr-glow" style={{ ["--x" as string]: x, animationDelay: `${i * 4 - 4}s` }} />
        ))}
      </div>
      <div className="hr-frame" aria-hidden />

      <div className="hr-in">
        <div className="hr-tags">
          <span className="hr-tag hr-tag-fr">Serveurs en France</span>
          <span className="hr-tag"><FileCheck2 size={17} aria-hidden />Prêt pour la facture électronique 2027</span>
        </div>

        <h1 className={`hr-h1 ${titre.className}`}>Toute votre paperasse <span>se fait sans vous.</span></h1>

        <p className="hr-p">
          Devis, factures, relances, pointage, paie et TVA. <span>Vous gardez un œil dessus, Cirrion prépare le reste.</span>
        </p>

        <div className="hr-cta">
          <Link href="/devis" className="hr-btn hr-btn-main">
            Demander un devis<i aria-hidden><ArrowRight size={17} /></i>
          </Link>
          <a href="https://calendly.com/cirrion-pro/30min" target="_blank" rel="noopener noreferrer" className="hr-btn hr-btn-alt">
            Réserver une démo
          </a>
        </div>

        <Link href="/essai-devis-vocal" className="hr-voice">
          <Mic size={17} aria-hidden /><span>Faites votre devis à la voix, gratuitement et sans inscription</span>
        </Link>
      </div>
    </section>
  );
}
