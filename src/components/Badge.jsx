import { categoryColors } from "../data/flashcards";

export default function Badge({ category }) {
  const colors = categoryColors[category] || { bg: "#F1EFE8", text: "#5F5E5A", border: "#B4B2A9" };

  return (
    <span
      style={{
        background: colors.bg,
        color: colors.text,
        border: `1px solid ${colors.border}`,
        borderRadius: "999px",
        padding: "2px 12px",
        fontSize: "11px",
        fontWeight: 600,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
      }}
    >
      {category}
    </span>
  );
}
