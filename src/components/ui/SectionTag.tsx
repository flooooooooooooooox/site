// Etiquette de section : un mot entre quatre petits coins. Fixe, sans
// animation. Les coins sont des degrades, il n'y a aucun element en plus.
const corners: string[] = ["left top", "right top", "left bottom", "right bottom"];

export default function SectionTag({ children, sombre = false }: { children: React.ReactNode; sombre?: boolean }) {
  const c = sombre ? "#8FB0FF" : "#2455D6";
  const bar = `linear-gradient(${c},${c})`;
  return (
    <span
      style={{
        display: "inline-block", padding: "0.42rem 0.95rem", marginBottom: "1.2rem",
        color: sombre ? "#DCE7FF" : "#33456F", fontSize: "0.86rem", fontWeight: 600, lineHeight: 1.3,
        backgroundImage: corners.flatMap(() => [bar, bar]).join(","),
        backgroundSize: corners.flatMap(() => ["9px 1.5px", "1.5px 9px"]).join(","),
        backgroundPosition: corners.flatMap((c) => [c, c]).join(","),
        backgroundRepeat: "no-repeat",
      }}
    >
      {children}
    </span>
  );
}
