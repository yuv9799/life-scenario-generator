"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { movies } from "@/data/movies";
import { foodItems } from "@/data/food";
import { books } from "@/data/books";
import { games } from "@/data/games";
import { playlists } from "@/data/music";
import { destinations } from "@/data/travel";
import RecommendationCard from "@/components/RecommendationCard";
import { FiRefreshCw, FiStar } from "react-icons/fi";

const categories = [
  { id: "movie", label: "Movie", icon: "🎬", data: movies, get: (arr: any[]) => arr[Math.floor(Math.random() * arr.length)] },
  { id: "food", label: "Food", icon: "🍕", data: foodItems, get: (arr: any[]) => arr[Math.floor(Math.random() * arr.length)] },
  { id: "book", label: "Book", icon: "📚", data: books, get: (arr: any[]) => arr[Math.floor(Math.random() * arr.length)] },
  { id: "game", label: "Game", icon: "🎮", data: games, get: (arr: any[]) => arr[Math.floor(Math.random() * arr.length)] },
  { id: "music", label: "Playlist", icon: "🎵", data: playlists, get: (arr: any[]) => arr[Math.floor(Math.random() * arr.length)] },
  { id: "travel", label: "Destination", icon: "✈️", data: destinations, get: (arr: any[]) => arr[Math.floor(Math.random() * arr.length)] },
];

export default function SurpriseMePage() {
  const [results, setResults] = useState<any[]>([]);
  const [generated, setGenerated] = useState(false);

  const generate = () => {
    const picks = categories.map(cat => {
      const shuffled = [...cat.data].sort(() => Math.random() - 0.5);
      return { ...shuffled[0], _category: cat.id, _icon: cat.icon };
    });
    setResults(picks);
    setGenerated(true);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-6xl mb-4 block">🎲</span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Surprise Me</h1>
          <p className="text-lg text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
            Can't decide? We'll pick something random from every category for you!
          </p>

          {!generated ? (
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={generate}
              className="btn-primary text-xl px-12 py-6 pulse-glow">
              <FiStar size={24} />
              Surprise Me!
            </motion.button>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <button onClick={generate} className="btn-secondary mb-8">
                <FiRefreshCw size={16} /> Generate Again
              </button>
              <div className="recommendations-grid">
                {results.map((item, i) => (
                  <RecommendationCard
                    key={`${item._category}-${item.id}`}
                    id={`surprise-${item._category}-${item.id}`}
                    type={item._category}
                    title={item.title || item.name}
                    description={item.description}
                    reason={item.moodMatch || `Randomly picked for you!`}
                    rating={item.rating}
                    tags={[item._category]}
                    metadata={[
                      { label: "Category", value: item._icon + " " + item._category },
                      ...(item.year ? [{ label: "Year", value: String(item.year) }] : []),
                    ]}
                    index={i}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}