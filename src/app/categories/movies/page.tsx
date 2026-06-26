"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { movieSituations, getMovieRecommendations, Movie } from "@/data/movies";
import RecommendationCard from "@/components/RecommendationCard";
import { useApp } from "@/context/AppContext";
import { FiRefreshCw } from "react-icons/fi";

export default function MoviesPage() {
  const [selectedSituation, setSelectedSituation] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [showResults, setShowResults] = useState(false);
  const { addToHistory } = useApp();

  const handleSituationSelect = (id: string) => {
    setSelectedSituation(id);
    const results = getMovieRecommendations(id);
    setRecommendations(results);
    setShowResults(true);
    
    addToHistory({
      id: `hist-${Date.now()}`,
      type: "movie",
      category: "Movies",
      query: movieSituations.find(s => s.id === id)?.label || "",
      results: results.map(r => ({
        id: r.id, type: "movie", title: r.title, description: r.description,
        reason: r.moodMatch, rating: r.rating, savedAt: new Date()
      })),
      createdAt: new Date(),
    });
  };

  const handleShuffle = () => {
    const results = getMovieRecommendations(selectedSituation || "");
    setRecommendations(results);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-5xl mb-4 block">🎬</span>
          <h1 className="text-4xl font-bold mb-3">Movie Recommendations</h1>
          <p className="text-lg text-[var(--text-secondary)]">How are you feeling right now?</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="situations"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto"
            >
              {movieSituations.map((s, i) => (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSituationSelect(s.id)}
                  className="glass-card p-4 text-left flex items-center gap-3 hover:border-[#6366f1] transition-all"
                >
                  <span className="text-2xl">{s.icon}</span>
                  <span className="font-medium">{s.label}</span>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex items-center justify-between mb-8 max-w-4xl mx-auto">
                <p className="text-lg">
                  Based on: <span className="font-bold gradient-text-primary">
                    {movieSituations.find(s => s.id === selectedSituation)?.label}
                  </span>
                </p>
                <button onClick={handleShuffle} className="btn-secondary text-sm py-2 px-4">
                  <FiRefreshCw size={14} />
                  Shuffle Again
                </button>
              </div>
              <div className="recommendations-grid max-w-7xl mx-auto">
                {recommendations.map((movie, i) => (
                  <RecommendationCard
                    key={movie.id}
                    id={movie.id}
                    type="movie"
                    title={movie.title}
                    description={movie.description}
                    reason={movie.moodMatch}
                    rating={movie.rating}
                    tags={movie.genres}
                    metadata={[
                      { label: "Year", value: String(movie.year) },
                      { label: "Runtime", value: movie.runtime },
                    ]}
                    onShuffle={handleShuffle}
                    index={i}
                  />
                ))}
              </div>
              <div className="text-center mt-8">
                <button
                  onClick={() => { setShowResults(false); setSelectedSituation(null); }}
                  className="btn-secondary"
                >
                  ← Try a different mood
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}