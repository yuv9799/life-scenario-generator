"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { destinations, Destination } from "@/data/travel";
import RecommendationCard from "@/components/RecommendationCard";
import { useApp } from "@/context/AppContext";
import { FiRefreshCw } from "react-icons/fi";

export default function TravelPage() {
  const [type, setType] = useState<string>("beach");
  const [recommendations, setRecommendations] = useState<Destination[]>([]);
  const [showResults, setShowResults] = useState(false);

  const types = [
    { id: "beach", label: "🏖️ Beach", color: "from-[#06b6d4]" },
    { id: "mountains", label: "🏔️ Mountains", color: "from-[#10b981]" },
    { id: "city", label: "🌆 City", color: "from-[#f59e0b]" },
    { id: "adventure", label: "🧗 Adventure", color: "from-[#f43f5e]" },
  ];

  const handleGenerate = () => {
    const filtered = destinations.filter(d => d.type === type).sort(() => Math.random() - 0.5);
    setRecommendations(filtered.slice(0, 4));
    setShowResults(true);
  };

  const handleShuffle = () => {
    const filtered = destinations.filter(d => d.type === type).sort(() => Math.random() - 0.5);
    setRecommendations(filtered.slice(0, 4));
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-5xl mb-4 block">✈️</span>
          <h1 className="text-4xl font-bold mb-3">Travel Destinations</h1>
          <p className="text-lg text-[var(--text-secondary)]">Where do you want to go?</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div key="setup" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl mx-auto space-y-6">
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">What type of trip?</h3>
                <div className="grid grid-cols-2 gap-3">
                  {types.map(t => (
                    <button key={t.id} onClick={() => setType(t.id)}
                      className={`px-4 py-4 rounded-xl font-medium transition-all text-left ${type === t.id ? `bg-gradient-to-r ${t.color} text-white` : "bg-[var(--card-hover)]"}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={handleGenerate} className="btn-primary w-full py-4 text-lg">Find Destinations</motion.button>
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-8 max-w-4xl mx-auto">
                <p className="text-lg">Your <span className="font-bold gradient-text-primary">destinations</span></p>
                <button onClick={handleShuffle} className="btn-secondary text-sm py-2 px-4"><FiRefreshCw size={14} /> Shuffle</button>
              </div>
              <div className="recommendations-grid max-w-7xl mx-auto">
                {recommendations.map((d, i) => (
                  <RecommendationCard key={d.id} id={d.id} type="travel" title={d.name} description={d.description}
                    reason={`Perfect ${d.type} destination - ${d.bestTime} is the best time to visit`}
                    tags={[d.type, d.distance]}
                    metadata={[{ label: "Distance", value: d.distance }, { label: "Travel", value: d.travelTime }, { label: "Budget", value: d.budget }]}
                    onShuffle={handleShuffle} index={i} />
                ))}
              </div>
              <div className="text-center mt-8">
                <button onClick={() => setShowResults(false)} className="btn-secondary">← Try different type</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}