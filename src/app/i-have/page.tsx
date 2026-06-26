"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { movies } from "@/data/movies";
import { foodItems } from "@/data/food";
import { books } from "@/data/books";
import RecommendationCard from "@/components/RecommendationCard";
import { FiSearch } from "react-icons/fi";

const budgetIdeas = [
  { amount: "₹200", food: "Masala Dosa + Chai", movie: "Stream a short film", activity: "Park visit" },
  { amount: "₹500", food: "Pizza or Biryani", movie: "Rent a movie online", activity: "Movie ticket (matinee)" },
  { amount: "₹1000", food: "Dinner for two", movie: "2 movie tickets", activity: "Bowling + snack" },
  { amount: "₹3000", food: "Fine dining", movie: "IMAX + popcorn combo", activity: "Mini road trip" },
];

export default function IHavePage() {
  const [input, setInput] = useState("");
  const [generated, setGenerated] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handleGenerate = () => {
    if (!input.trim()) return;

    const val = input.replace(/[^0-9]/g, "");
    const num = parseInt(val) || 0;

    // Pick budget-friendly items
    const cheapFood = foodItems.filter(f => {
      const price = parseInt(f.estimatedPrice.replace(/[^0-9]/g, ""));
      return price <= num || num === 0;
    });

    let moviePick: any[] = [];
    if (num >= 100) {
      // You can stream something with any budget
      moviePick = [...movies].sort(() => Math.random() - 0.5).slice(0, 2);
    }

    const picks = [
      ...cheapFood.sort(() => Math.random() - 0.5).slice(0, 2).map(f => ({ ...f, _type: "food", title: f.name })),
      ...moviePick.map(m => ({ ...m, _type: "movie" })),
      ...[...books].sort(() => Math.random() - 0.5).slice(0, 1).map(b => ({ ...b, _type: "book" })),
    ].sort(() => Math.random() - 0.5);

    setResults(picks);
    setGenerated(true);
  };

  return (
    <div className="content-section" style={{ paddingTop: "2rem", maxWidth: "720px" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <span style={{ fontSize: "3rem", display: "block", marginBottom: "0.75rem" }}>🤔</span>
          <h1 className="hero-title" style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>I Have...</h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem" }}>
            Tell us what you've got and we'll figure out the rest
          </p>
        </div>

        {/* Input */}
        <div className="apple-card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
          <p style={{ fontSize: "0.8125rem", color: "var(--text-tertiary)", marginBottom: "0.75rem" }}>
            Try: &ldquo;₹500&rdquo;, &ldquo;20 minutes&rdquo;, &ldquo;one friend&rdquo;, &ldquo;a scooter&rdquo;
          </p>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              placeholder="I have..."
              className="apple-input"
              style={{ fontSize: "1rem" }}
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              className="apple-button"
              style={{ whiteSpace: "nowrap" }}
            >
              <FiSearch size={14} /> Go
            </motion.button>
          </div>
        </div>

        {/* Budget quick picks */}
        <div className="mb-6">
          <h2 className="section-title mb-3">Quick budget ideas</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {budgetIdeas.map((idea) => (
              <button
                key={idea.amount}
                onClick={() => { setInput(idea.amount); }}
                className="apple-card"
                style={{
                  padding: "1rem",
                  textAlign: "center",
                  cursor: "pointer",
                  background: "none",
                  border: "1px solid var(--border-light)",
                  width: "100%",
                  color: "var(--text)",
                }}
              >
                <div style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.25rem" }}>
                  {idea.amount}
                </div>
                <div style={{ fontSize: "0.6875rem", color: "var(--text-tertiary)" }}>
                  🍕 {idea.food}
                </div>
                <div style={{ fontSize: "0.6875rem", color: "var(--text-tertiary)" }}>
                  🎬 {idea.movie}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {generated && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div
              className="apple-card"
              style={{
                padding: "1rem 1.25rem",
                marginBottom: "1rem",
                background: "var(--bg-secondary)",
                border: "none",
              }}
            >
              <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>
                Since you have <strong style={{ color: "var(--text)" }}>{input}</strong>, try these:
              </p>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map((item, i) => (
                  <RecommendationCard
                    key={`ihave-${item._type}-${item.id}`}
                    id={`ihave-${item._type}-${item.id}`}
                    type={item._type}
                    title={item.title || item.name}
                    description={item.description}
                    reason={item.moodMatch || "Fits your budget!"}
                    rating={item.rating}
                    tags={[item._type]}
                    index={i}
                  />
                ))}
              </div>
            ) : (
              <div className="apple-card" style={{ padding: "2rem", textAlign: "center" }}>
                <p style={{ color: "var(--text-secondary)" }}>
                  Hmm, nothing matches that. Try a different amount like ₹200 or ₹500!
                </p>
              </div>
            )}

            <div style={{ textAlign: "center", marginTop: "1rem" }}>
              <button onClick={() => { setGenerated(false); setInput(""); }} className="apple-button-ghost">
                Try again
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}