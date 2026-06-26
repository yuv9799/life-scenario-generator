"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { foodSituations, getFoodRecommendations, FoodItem } from "@/data/food";
import RecommendationCard from "@/components/RecommendationCard";
import { useApp } from "@/context/AppContext";
import { FiRefreshCw } from "react-icons/fi";

export default function FoodPage() {
  const [showFilters, setShowFilters] = useState(true);
  const [veg, setVeg] = useState(false);
  const [spicy, setSpicy] = useState(false);
  const [budget, setBudget] = useState("medium");
  const [withWhom, setWithWhom] = useState("alone");
  const [recommendations, setRecommendations] = useState<FoodItem[]>([]);
  const [showResults, setShowResults] = useState(false);
  const { addToHistory } = useApp();

  const handleGenerate = () => {
    const results = getFoodRecommendations(budget, veg, spicy, withWhom);
    setRecommendations(results);
    setShowResults(true);
    setShowFilters(false);

    addToHistory({
      id: `hist-food-${Date.now()}`,
      type: "food",
      category: "Food",
      query: `${veg ? "Veg" : "Non-Veg"}, ${spicy ? "Spicy" : "Mild"}, ${budget} budget`,
      results: results.map(r => ({
        id: r.id, type: "food", title: r.name, description: r.description,
        reason: r.moodMatch, savedAt: new Date()
      })),
      createdAt: new Date(),
    });
  };

  const handleShuffle = () => {
    const results = getFoodRecommendations(budget, veg, spicy, withWhom);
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
          <span className="text-5xl mb-4 block">🍕</span>
          <h1 className="text-4xl font-bold mb-3">Food Recommendations</h1>
          <p className="text-lg text-[var(--text-secondary)]">What are you craving?</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="filters"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              {/* Veg/Non-Veg */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">Diet Preference</h3>
                <div className="flex gap-3">
                  {["veg", "non-veg", "any"].map(type => (
                    <button
                      key={type}
                      onClick={() => setVeg(type === "veg")}
                      className={`px-6 py-3 rounded-xl font-medium transition-all ${
                        (type === "veg" && veg) || (type === "non-veg" && !veg) 
                          ? "bg-[#6366f1] text-white" 
                          : type === "any" && !veg && !spicy
                          ? "bg-[#6366f1] text-white"
                          : "bg-[var(--card-hover)]"
                      }`}
                    >
                      {type === "veg" ? "🥬 Veg" : type === "non-veg" ? "🍗 Non-Veg" : "🤷 Any"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spicy */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">Spice Level</h3>
                <div className="flex gap-3">
                  {["mild", "spicy"].map(s => (
                    <button
                      key={s}
                      onClick={() => setSpicy(s === "spicy")}
                      className={`px-6 py-3 rounded-xl font-medium transition-all ${
                        (s === "spicy" && spicy) || (s === "mild" && !spicy)
                          ? "bg-[#f59e0b] text-white"
                          : "bg-[var(--card-hover)]"
                      }`}
                    >
                      {s === "mild" ? "🌿 Mild" : "🌶️ Spicy"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Who */}
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">Who are you eating with?</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "alone", label: "🧑 Alone" },
                    { id: "friends", label: "👥 Friends" },
                    { id: "family", label: "👨‍👩‍👧‍👦 Family" },
                    { id: "date", label: "💑 Date" },
                  ].map(w => (
                    <button
                      key={w.id}
                      onClick={() => setWithWhom(w.id)}
                      className={`px-4 py-3 rounded-xl font-medium transition-all ${
                        withWhom === w.id ? "bg-[#6366f1] text-white" : "bg-[var(--card-hover)]"
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGenerate}
                className="btn-primary w-full py-4 text-lg"
              >
                Show Me What to Eat
              </motion.button>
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
                  <span className="font-bold gradient-text-primary">Your perfect meal</span>
                </p>
                <button onClick={handleShuffle} className="btn-secondary text-sm py-2 px-4">
                  <FiRefreshCw size={14} />
                  Shuffle Again
                </button>
              </div>
              <div className="recommendations-grid max-w-7xl mx-auto">
                {recommendations.map((food, i) => (
                  <RecommendationCard
                    key={food.id}
                    id={food.id}
                    type="food"
                    title={food.name}
                    description={food.description}
                    reason={food.moodMatch}
                    tags={[food.category, food.difficulty]}
                    metadata={[
                      { label: "Price", value: food.estimatedPrice },
                      { label: "Difficulty", value: food.difficulty },
                    ]}
                    onShuffle={handleShuffle}
                    index={i}
                  />
                ))}
              </div>
              <div className="text-center mt-8">
                <button onClick={() => { setShowResults(false); setShowFilters(true); }} className="btn-secondary">
                  ← Try different preferences
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}