"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const categories = [
  { id: "movies", label: "Perfect for Tonight", icon: "🎬", desc: "Movies based on your mood", color: "#0071e3" },
  { id: "food", label: "Today's Craving", icon: "🍕", desc: "What to eat right now", color: "#ff9f0a" },
  { id: "music", label: "Your Soundtrack", icon: "🎵", desc: "Music for any moment", color: "#34c759" },
  { id: "books", label: "Book Escape", icon: "📚", desc: "Your next great read", color: "#af52de" },
  { id: "games", label: "Game Time", icon: "🎮", desc: "What to play today", color: "#ff375f" },
  { id: "travel", label: "Escape Plan", icon: "✈️", desc: "Where to go next", color: "#5ac8fa" },
];

const quickActions = [
  { href: "/surprise-me", icon: "🎲", label: "Surprise Me", color: "#f472b6" },
  { href: "/fix-my-mood", icon: "🩹", label: "Fix My Mood", color: "#a855f7" },
  { href: "/today-is", icon: "📅", label: "Today Is...", color: "#14b8a6" },
  { href: "/i-have", icon: "🤔", label: "I Have...", color: "#eab308" },
  { href: "/moments", icon: "😊", label: "Moments", color: "#0071e3" },
  { href: "/history", icon: "🕐", label: "History", color: "#636366" },
];

export default function CategoriesPage() {
  return (
    <div className="content-section" style={{ paddingTop: "2rem" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="hero-title mb-2">
          What are you in the <span style={{ color: "var(--accent)" }}>mood</span> for?
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", marginBottom: "2rem" }}>
          No filters. No genres. Just pick what feels right.
        </p>
      </motion.div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="section-title mb-3">Quick Actions</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {quickActions.map((action, i) => (
            <motion.div
              key={action.href}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={action.href}>
                <div
                  className="apple-card"
                  style={{
                    padding: "1rem 0.5rem",
                    textAlign: "center",
                    background: `linear-gradient(135deg, ${action.color}15, transparent)`,
                  }}
                >
                  <span style={{ fontSize: "1.5rem", display: "block", marginBottom: "0.25rem" }}>{action.icon}</span>
                  <span style={{ fontSize: "0.75rem", fontWeight: 500 }}>{action.label}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <h2 className="section-title mb-3">All Categories</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link href={`/categories/${cat.id}`}>
              <div className="apple-card" style={{ padding: "1.5rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${cat.color}10, transparent)`, opacity: 0, transition: "opacity 0.3s" }}
                  className="group-hover:opacity-100" />
                <span style={{ fontSize: "2.5rem", display: "block", marginBottom: "0.5rem" }}>{cat.icon}</span>
                <h3 className="card-title" style={{ marginBottom: "0.25rem" }}>{cat.label}</h3>
                <p style={{ fontSize: "0.75rem", color: "var(--text-tertiary)" }}>{cat.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}