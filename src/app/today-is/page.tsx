"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { movies } from "@/data/movies";
import { foodItems } from "@/data/food";
import { playlists } from "@/data/music";
import { books } from "@/data/books";
import RecommendationCard from "@/components/RecommendationCard";
import { FiRefreshCw } from "react-icons/fi";

const todaySituations = [
  { id: "birthday", label: "It's My Birthday", icon: "🎂" },
  { id: "exams-done", label: "Finished Exams", icon: "🎓" },
  { id: "promotion", label: "Got a Promotion", icon: "💼" },
  { id: "rainy", label: "Rainy Day", icon: "🌧️" },
  { id: "sunday", label: "Sunday Morning", icon: "☀️" },
  { id: "heartbreak", label: "Heartbreak", icon: "💔" },
  { id: "first-salary", label: "First Salary", icon: "💰" },
  { id: "holiday", label: "Holiday", icon: "🏖️" },
];

export default function TodayIsPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [results, setResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
    const picks = [
      { ...movies.sort(() => Math.random() - 0.5)[0], _type: "movie" },
      { ...foodItems.sort(() => Math.random() - 0.5)[0], _type: "food", title: foodItems[0].name },
      { ...playlists.sort(() => Math.random() - 0.5)[0], _type: "music" },
      { ...books.sort(() => Math.random() - 0.5)[0], _type: "book" },
    ];
    setResults(picks);
    setShowResults(true);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-5xl mb-4 block">📅</span>
          <h1 className="text-4xl font-bold mb-3">Today Is...</h1>
          <p className="text-lg text-[var(--text-secondary)]">What kind of day is it?</p>
        </motion.div>

        {!showResults ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {todaySituations.map((s, i) => (
              <motion.button key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(s.id)}
                className="glass-card p-6 text-center hover:border-[#6366f1] transition-all">
                <span className="text-4xl block mb-3">{s.icon}</span>
                <span className="font-medium">{s.label}</span>
              </motion.button>
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="text-center mb-8">
              <p className="text-lg mb-4">
                It's <span className="font-bold gradient-text-primary">{todaySituations.find(s => s.id === selected)?.label}</span>! Here's your perfect day:
              </p>
              <button onClick={() => { setShowResults(false); setSelected(null); }} className="btn-secondary">← Pick another day</button>
            </div>
            <div className="recommendations-grid">
              {results.map((item, i) => (
                <RecommendationCard
                  key={`today-${item.id}`}
                  id={`today-${item._type}-${item.id}`}
                  type={item._type}
                  title={item.title || item.name}
                  description={item.description}
                  reason={item.moodMatch || "Perfect for today!"}
                  rating={item.rating}
                  tags={[item._type]}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}