import Badge from "./Badge";

export default function DeckList({ cards, currentIndex, onSelect }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        width: "100%",
        maxWidth: 420,
        margin: "0 auto",
        maxHeight: 280,
        overflowY: "auto",
        paddingRight: 4,
      }}
    >
      {cards.map((card, index) => (
        <button
          key={card.id}
          onClick={() => onSelect(index)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 14px",
            background: index === currentIndex ? "#F0F0F0" : "transparent",
            border: `1.5px solid ${index === currentIndex ? "#C8C8C8" : "#EBEBEB"}`,
            borderRadius: 12,
            cursor: "pointer",
            textAlign: "left",
            transition: "all 0.2s",
          }}
        >
          <span
            style={{
              minWidth: 26,
              height: 26,
              borderRadius: "50%",
              background: index === currentIndex ? "#1C1C1E" : "#F0F0F0",
              color: index === currentIndex ? "#FFF" : "#888",
              fontSize: 12,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {index + 1}
          </span>
          <span style={{ flex: 1, fontSize: 14, color: "#1a1a1a", fontWeight: 500 }}>
            {card.front}
          </span>
          <Badge category={card.category} />
        </button>
      ))}
    </div>
  );
}
