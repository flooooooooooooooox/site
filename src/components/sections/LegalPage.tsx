"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";

/** Un paragraphe, un sous-titre ou une liste a puces. */
export type LegalItem = string | { sub: string } | { list: string[] };
export type LegalBlock = { id?: string; lang?: string; heading: string; body: LegalItem[] };

const LINK = /(https:\/\/[^\s)]+|[\w.-]+@[\w-]+\.\w+)/g;

/** Rend cliquables les adresses web et e-mail ecrites dans le texte. */
function withLinks(text: string) {
  return text.split(LINK).map((part, i) =>
    i % 2 === 0 ? part : (
      <a
        key={i}
        href={part.startsWith("https://") ? part : `mailto:${part}`}
        style={{ color: "#2455D6", textDecoration: "underline", overflowWrap: "anywhere" }}
      >
        {part}
      </a>
    )
  );
}

const TEXT = { color: "rgba(var(--text-rgb),0.7)", fontSize: "1rem", lineHeight: 1.75 } as const;

function Item({ item }: { item: LegalItem }) {
  if (typeof item === "string") return <p style={TEXT}>{withLinks(item)}</p>;
  if ("sub" in item) {
    return <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text)", marginTop: "0.6rem" }}>{item.sub}</h3>;
  }
  return (
    <ul style={{ ...TEXT, listStyle: "disc", paddingLeft: "1.2rem", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      {item.list.map((l) => <li key={l}>{withLinks(l)}</li>)}
    </ul>
  );
}

export default function LegalPage({
  badge,
  title,
  updated,
  blocks,
}: {
  badge: string;
  title: string;
  updated: string;
  blocks: LegalBlock[];
}) {
  // Ouverture directe sur une ancre : le defilement doux du navigateur est
  // parfois interrompu au chargement sur mobile. On y va sans animation.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    const raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{ position: "relative", zIndex: 1, maxWidth: "48rem", margin: "0 auto", padding: "clamp(8rem,16vh,11rem) 6vw 6rem" }}>
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          display: "inline-block",
          padding: "6px 20px",
          borderRadius: "999px",
          border: "1px solid rgba(36,85,214,0.25)",
          background: "rgba(36,85,214,0.07)",
          color: "#2455D6",
          fontSize: ".78rem",
          fontWeight: 600,
          letterSpacing: ".1em",
          textTransform: "uppercase",
          marginBottom: "1.4rem",
        }}
      >
        {badge}
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        style={{ fontFamily: "var(--font-nunito)", fontWeight: 900, fontSize: "clamp(2.2rem,5vw,3.4rem)", lineHeight: 1.1, color: "var(--text)", marginBottom: "0.8rem" }}
      >
        {title}
      </motion.h1>
      <p style={{ color: "rgba(var(--text-rgb),0.45)", fontSize: ".85rem", marginBottom: "3rem" }}>
        Dernière mise à jour : {updated}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {blocks.map((b, i) => (
          <motion.section
            key={b.heading}
            id={b.id}
            lang={b.lang}
            style={{ scrollMarginTop: "6rem" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.2) }}
          >
            <h2 style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, fontSize: "1.2rem", color: "var(--text)", marginBottom: "0.9rem" }}>
              {b.heading}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {b.body.map((p, j) => (
                <Item key={j} item={p} />
              ))}
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
