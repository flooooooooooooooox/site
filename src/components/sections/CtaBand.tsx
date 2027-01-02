import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTag from "@/components/ui/SectionTag";

/** Le dernier appel : un bloc bleu, avec les deux memes boutons qu'en haut de page. */
export default function CtaBand() {
  return (
    <section className="cta">
      <div className="cta-box">
        <span className="cta-dots" aria-hidden />
        <div className="cta-in">
          <SectionTag sombre>Passez à l&apos;action</SectionTag>
          <h2 className="cta-h2">Prêt à récupérer votre&nbsp;temps&nbsp;?</h2>
          <p className="cta-p">Dites-nous votre métier, on vous répond sous 24&nbsp;h.</p>
          <div className="cta-btns">
            <Link href="/devis" className="cta-btn cta-main">Demander un devis<ArrowRight size={18} aria-hidden /></Link>
            <a href="https://calendly.com/cirrion-pro/30min" target="_blank" rel="noopener noreferrer" className="cta-btn cta-alt">Réserver une démo</a>
          </div>
        </div>
      </div>

      <style>{`
        .cta { position: relative; padding: 0 clamp(10px,2vw,28px) clamp(3rem,6vw,5rem); }
        .cta-box {
          position: relative; overflow: hidden; max-width: 1180px; margin: 0 auto; text-align: center;
          padding: clamp(2.8rem,6vw,4.8rem) clamp(18px,4vw,3rem); border-radius: clamp(22px,2.6vw,34px);
          background: linear-gradient(155deg, #17337C 0%, #1F4CC4 100%);
        }
        /* Le nuage du logo, en trame de points, comme en haut de page. */
        .cta-dots {
          position: absolute; left: 50%; top: 50%; width: min(760px,130%); aspect-ratio: 421 / 287; transform: translate(-50%,-50%);
          opacity: .3; pointer-events: none;
          background: radial-gradient(circle, #9DBBFF 1.25px, transparent 1.6px) 0 0 / 7px 7px;
          -webkit-mask: url(/logo-cirrion.png) center / contain no-repeat;
          mask: url(/logo-cirrion.png) center / contain no-repeat;
        }
        .cta-in { position: relative; }
        .cta-h2 { font-family: var(--font-nunito); font-weight: 800; font-size: clamp(2rem,4.6vw,3.2rem); line-height: 1.12; letter-spacing: -.02em; color: #FFFFFF; text-wrap: balance; }
        .cta-p { margin-top: .9rem; color: #DCE7FF; font-size: clamp(1rem,1.6vw,1.12rem); line-height: 1.55; text-wrap: balance; }
        .cta-btns { display: flex; flex-wrap: wrap; justify-content: center; gap: .8rem; margin-top: 1.8rem; }
        .cta-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: .6rem; min-height: 52px; padding: 0 1.7rem;
          border-radius: 999px; font-size: 1rem; font-weight: 600; text-decoration: none;
        }
        .cta-main { background: #FFFFFF; color: #1B45B4; border: 1px solid #FFFFFF; }
        .cta-main:hover { background: #E4ECFF; }
        .cta-alt { background: #1D45AE; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.5); }
        .cta-alt:hover { border-color: #FFFFFF; }
        .cta-btn:focus-visible { outline: 3px solid rgba(255,255,255,0.6); outline-offset: 3px; }
        @media (max-width: 640px) { .cta-btn { width: 100%; max-width: 24rem; } }
      `}</style>
    </section>
  );
}
