import Badge from "./Badge";

export default function FlashCard({ card, isFlipped, onFlip }) {
  return (
    <div
      onClick={onFlip}
      style={{
        perspective: "1200px",
        cursor: "pointer",
        width: "100%",
        maxWidth: 420,
        margin: "0 auto",
        height: 260,
        userSelect: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background: "#FAFAFA",
            border: "1.5px solid #E5E5E0",
            borderRadius: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            padding: 32,
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
          }}
        >
          <div style={{ position: "absolute", top: 16, right: 20 }}>
            <Badge category={card.category} />
          </div>
          <span style={{ fontSize: 52, fontWeight: 700, color: "#1a1a1a", letterSpacing: "-1px" }}>
            {card.front}
          </span>
          <span style={{ fontSize: 13, color: "#999", marginTop: 4 }}>tap to reveal</span>
        </div>

        {/* Back */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: "#1C1C1E",
            border: "1.5px solid #333",
            borderRadius: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            padding: 32,
            boxShadow: "0 4px 24px rgba(0,0,0,0.25)",
          }}
        >
          <span style={{ fontSize: 40, fontWeight: 700, color: "#F5F5F5", letterSpacing: "-0.5px" }}>
            {card.back}
          </span>
          <div
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 10,
              padding: "8px 16px",
              marginTop: 4,
            }}
          >
            <span style={{ fontSize: 14, color: "#AAAAAA", fontStyle: "italic" }}>
              {card.example}
            </span>
          </div>
          <span style={{ fontSize: 12, color: "#555", marginTop: 4 }}>tap to go back</span>
        </div>
      </div>
    </div>
  );
}
