"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowRight, FiSearch } from "react-icons/fi";

const moments = [
  { id: "exams", label: "Finished Exams", icon: "🎓", color: "#0071e3" },
  { id: "rain", label: "Rainy Evening", icon: "🌧️", color: "#636366" },
  { id: "weekend", label: "Weekend", icon: "🎉", color: "#ff9f0a" },
  { id: "heartbreak", label: "Heartbreak", icon: "💔", color: "#ff375f" },
  { id: "birthday", label: "Birthday", icon: "🎂", color: "#ff6482" },
  { id: "burnout", label: "Burnout", icon: "😩", color: "#aeaeb2" },
  { id: "date", label: "Date Night", icon: "💑", color: "#ff375f" },
  { id: "alone", label: "Home Alone", icon: "🏠", color: "#5856d6" },
];

const categories = [
  { id: "movies", label: "Perfect for Tonight", icon: "🎬", href: "/categories/movies" },
  { id: "food", label: "Today's Craving", icon: "🍕", href: "/categories/food" },
  { id: "music", label: "Your Soundtrack", icon: "🎵", href: "/categories/music" },
  { id: "books", label: "Book Escape", icon: "📚", href: "/categories/books" },
  { id: "games", label: "Game Time", icon: "🎮", href: "/categories/games" },
  { id: "travel", label: "Escape Plan", icon: "✈️", href: "/categories/travel" },
];

const moods = [
  { emoji: "😁", label: "Happy" },
  { emoji: "😭", label: "Sad" },
  { emoji: "😴", label: "Tired" },
  { emoji: "🤯", label: "Mind Blown" },
  { emoji: "🥳", label: "Party" },
  { emoji: "☔", label: "Rainy" },
  { emoji: "❤️", label: "Romantic" },
  { emoji: "😨", label: "Horror" },
  { emoji: "😌", label: "Relax" },
  { emoji: "🔥", label: "Motivated" },
];

const examples = [
  { text: "I finished my exams", href: "/moments/exams" },
  { text: "It's raining", href: "/moments/rain" },
  { text: "I'm bored", href: "/moments/bored" },
  { text: "I have ₹500", href: "/i-have" },
  { text: "Weekend with friends", href: "/moments/weekend" },
];

export default function Home() {
  const router = useRouter();

  return (
    <div>
      {/* Hero */}
      <section className="content-section" style={{ paddingTop: "3rem", paddingBottom: "1.5rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="hero-title mb-3">
            What are you
            <br />
            feeling <span style={{ color: "var(--accent)" }}>today</span>?
          </h1>

          {/* Quick situation chips */}
          <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: "0.75rem", marginTop: "1.5rem" }}>
            Pick a situation:
          </p>
          <div className="flex flex-wrap gap-2">
            {examples.map((ex) => (
              <Link key={ex.text} href={ex.href}>
                <button
                  className="apple-chip"
                  style={{ fontSize: "0.8125rem", padding: "0.5rem 1rem" }}
                >
                  ✓ {ex.text}
                </button>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Discover Row */}
      <section className="content-section-wide">
        <div className="flex items-center justify-between px-4 mb-4">
          <h2 className="section-title">✨ Discover</h2>
          <Link href="/categories" style={{ color: "var(--accent)", fontSize: "0.8125rem", fontWeight: 500 }}>
            See all
          </Link>
        </div>
        <div className="scroll-x">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              className="scroll-item"
              style={{ width: "160px" }}
            >
              <Link href={cat.href}>
                <div className="apple-card" style={{ aspectRatio: "3/4", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
                  <span style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>{cat.icon}</span>
                  <span className="card-title" style={{ textAlign: "center", fontSize: "0.8125rem" }}>{cat.label}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mood Grid */}
      <section className="content-section-wide">
        <div className="px-4 mb-4">
          <h2 className="section-title">😊 Mood</h2>
        </div>
        <div className="scroll-x">
          {moods.map((mood, i) => (
            <motion.div
              key={mood.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.03 * i }}
              className="scroll-item"
            >
              <Link href={`/moments?mood=${mood.label}`}>
                <div
                  className="apple-card"
                  style={{
                    width: "100px",
                    height: "100px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontSize: "2rem", marginBottom: "0.25rem" }}>{mood.emoji}</span>
                  <span style={{ fontSize: "0.6875rem", fontWeight: 500 }}>{mood.label}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Occasions */}
      <section className="content-section-wide">
        <div className="px-4 mb-4">
          <h2 className="section-title">🎉 Occasions</h2>
        </div>
        <div className="scroll-x">
          {moments.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * i }}
              className="scroll-item"
            >
              <Link href={`/moments/${m.id}`}>
                <div className="apple-card" style={{ width: "140px", padding: "1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontSize: "1.5rem" }}>{m.icon}</span>
                  <span className="card-title" style={{ fontSize: "0.8125rem" }}>{m.label}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Budget & Time */}
      <section className="content-section">
        <h2 className="section-title mb-4">💰 Budget</h2>
        <div className="flex gap-2 flex-wrap mb-8">
          {["₹0", "₹200", "₹500", "₹1000", "₹3000", "₹5000+"].map((b) => (
            <Link key={b} href="/i-have">
              <button className="apple-chip">{b}</button>
            </Link>
          ))}
        </div>

        <h2 className="section-title mb-4">⏳ Time Available</h2>
        <div className="flex gap-2 flex-wrap">
          {["15 mins", "30 mins", "1 hour", "Half Day", "Whole Day", "Weekend"].map((t) => (
            <Link key={t} href="/moments">
              <button className="apple-chip">{t}</button>
            </Link>
          ))}
        </div>
      </section>

      {/* Surprise Me */}
      <section className="content-section" style={{ textAlign: "center", paddingTop: "1rem", paddingBottom: "3rem" }}>
        <Link href="/surprise-me">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="apple-card"
            style={{
              padding: "2.5rem 2rem",
              background: "linear-gradient(135deg, var(--accent), #5856d6)",
              color: "white",
              border: "none",
            }}
          >
            <span style={{ fontSize: "2.5rem", display: "block", marginBottom: "0.75rem" }}>🎲</span>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "0.25rem" }}>
              Surprise Me
            </h2>
            <p style={{ fontSize: "0.875rem", opacity: 0.7 }}>Nothing else. Just tap.</p>
          </motion.div>
        </Link>
      </section>

      {/* Footer spacer for bottom nav */}
      <div style={{ height: "16px" }} />
    </div>
  );
}