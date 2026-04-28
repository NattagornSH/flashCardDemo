import { useState } from "react";
import { flashcardsData } from "./data/flashcards";
import FlashCard from "./components/FlashCard";
import Badge from "./components/Badge";
import ProgressBar from "./components/ProgressBar";
import DeckList from "./components/DeckList";

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showDeck, setShowDeck] = useState(false);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(flashcardsData.map((c) => c.category))];

  const filteredCards =
    filter === "All" ? flashcardsData : flashcardsData.filter((c) => c.category === filter);

  const safeIndex = Math.min(currentIndex, filteredCards.length - 1);
  const card = filteredCards[safeIndex];

  // Event handler 1: flip card
  const handleFlip = () => setIsFlipped((prev) => !prev);

  // Event handler 2: go to next card
  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex((i) => (i + 1) % filteredCards.length), 150);
  };

  // Event handler 3: go to previous card
  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(
      () => setCurrentIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length),
      150
    );
  };

  // Event handler 4: select card from deck list
  const handleSelect = (index) => {
    setIsFlipped(false);
    setCurrentIndex(index);
    setShowDeck(false);
  };

  // Event handler 5: change category filter
  const handleFilterChange = (cat) => {
    setFilter(cat);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FAFAFA",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
        gap: 32,
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center" }}>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#1a1a1a",
            margin: 0,
            letterSpacing: "-0.5px",
          }}
        >
          🇯🇵 Japanese Flashcards
        </h1>
        <p style={{ fontSize: 14, color: "#888", margin: "6px 0 0" }}>
          Tap a card to reveal the answer
        </p>
      </div>

      {/* Category Filter — rendered with .map() */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilterChange(cat)}
            style={{
              padding: "6px 16px",
              borderRadius: 999,
              border: "1.5px solid",
              borderColor: filter === cat ? "#1C1C1E" : "#DEDEDE",
              background: filter === cat ? "#1C1C1E" : "transparent",
              color: filter === cat ? "#FFF" : "#555",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Progress Bar component */}
      <ProgressBar current={safeIndex + 1} total={filteredCards.length} />

      {/* Conditional render: show card or empty state */}
      {filteredCards.length > 0 ? (
        <FlashCard card={card} isFlipped={isFlipped} onFlip={handleFlip} />
      ) : (
        <div style={{ color: "#888", fontSize: 15 }}>No cards in this category.</div>
      )}

      {/* Navigation Buttons */}
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <button
          onClick={handlePrev}
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "1.5px solid #DEDEDE",
            background: "#FFF",
            fontSize: 20,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ←
        </button>
        <button
          onClick={() => setShowDeck((v) => !v)}
          style={{
            padding: "10px 24px",
            borderRadius: 999,
            border: "1.5px solid #DEDEDE",
            background: showDeck ? "#1C1C1E" : "#FFF",
            color: showDeck ? "#FFF" : "#333",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {showDeck ? "Hide Deck" : "View Deck"}
        </button>
        <button
          onClick={handleNext}
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "1.5px solid #DEDEDE",
            background: "#FFF",
            fontSize: 20,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          →
        </button>
      </div>

      {/* Conditional render: Deck List */}
      {showDeck && (
        <div style={{ width: "100%", maxWidth: 420 }}>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "#888",
              margin: "0 0 12px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            All Cards
          </h3>
          <DeckList cards={filteredCards} currentIndex={safeIndex} onSelect={handleSelect} />
        </div>
      )}
    </div>
  );
}
