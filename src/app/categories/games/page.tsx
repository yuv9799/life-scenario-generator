"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gameSituations, getGameRecommendations, Game } from "@/data/games";
import RecommendationCard from "@/components/RecommendationCard";
import { useApp } from "@/context/AppContext";
import { FiRefreshCw } from "react-icons/fi";

export default function GamesPage() {
  const [step, setStep] = useState<"setup" | "results">("setup");
  const [platform, setPlatform] = useState("any");
  const [multiplayer, setMultiplayer] = useState(false);
  const [sessionLength, setSessionLength] = useState("any");
  const [recommendations, setRecommendations] = useState<Game[]>([]);
  const { addToHistory } = useApp();

  const handleGenerate = () => {
    const results = getGameRecommendations(platform, multiplayer, sessionLength);
    setRecommendations(results);
    setStep("results");
    addToHistory({
      id: `hist-game-${Date.now()}`, type: "game", category: "Games",
      query: `${platform}, ${multiplayer ? "Multiplayer" : "Single"}, ${sessionLength}`,
      results: results.map(r => ({ id: r.id, type: "game", title: r.title, description: r.description, reason: r.moodMatch, rating: r.rating, savedAt: new Date() })),
      createdAt: new Date(),
    });
  };

  const handleShuffle = () => setRecommendations(getGameRecommendations(platform, multiplayer, sessionLength));

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-5xl mb-4 block">🎮</span>
          <h1 className="text-4xl font-bold mb-3">Game Recommendations</h1>
          <p className="text-lg text-[var(--text-secondary)]">What do you want to play?</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {step === "setup" ? (
            <motion.div key="setup" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl mx-auto space-y-6">
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">Platform</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[{ id: "pc", label: "🖥️ PC" }, { id: "playstation", label: "🎮 PlayStation" }, { id: "xbox", label: "🎮 Xbox" }, { id: "mobile", label: "📱 Mobile" }, { id: "any", label: "🤷 Any" }].map(p => (
                    <button key={p.id} onClick={() => setPlatform(p.id)}
                      className={`px-4 py-3 rounded-xl font-medium transition-all ${platform === p.id ? "bg-[#6366f1] text-white" : "bg-[var(--card-hover)]"}`}>{p.label}</button>
                  ))}
                </div>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">Play Style</h3>
                <div className="flex gap-3">
                  {[{ id: false, label: "🧑 Solo" }, { id: true, label: "👥 Multiplayer" }].map(p => (
                    <button key={String(p.id)} onClick={() => setMultiplayer(p.id)}
                      className={`px-6 py-3 rounded-xl font-medium transition-all ${multiplayer === p.id ? "bg-[#f43f5e] text-white" : "bg-[var(--card-hover)]"}`}>{p.label}</button>
                  ))}
                </div>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-semibold mb-4">Session Length</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[{ id: "short", label: "⏱️ Quick" }, { id: "medium", label: "🎯 Medium" }, { id: "long", label: "🌙 All Weekend" }].map(s => (
                    <button key={s.id} onClick={() => setSessionLength(s.id)}
                      className={`px-4 py-3 rounded-xl font-medium transition-all ${sessionLength === s.id ? "bg-[#6366f1] text-white" : "bg-[var(--card-hover)]"}`}>{s.label}</button>
                  ))}
                </div>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={handleGenerate} className="btn-primary w-full py-4 text-lg">
                Find Games
              </motion.button>
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-8 max-w-4xl mx-auto">
                <p className="text-lg">Your <span className="font-bold gradient-text-primary">game picks</span></p>
                <button onClick={handleShuffle} className="btn-secondary text-sm py-2 px-4"><FiRefreshCw size={14} /> Shuffle</button>
              </div>
              <div className="recommendations-grid max-w-7xl mx-auto">
                {recommendations.map((game, i) => (
                  <RecommendationCard key={game.id} id={game.id} type="game" title={game.title} description={game.description}
                    reason={game.moodMatch} rating={game.rating} tags={[game.genre]}
                    metadata={[{ label: "Platform", value: game.platform.join(", ") }]}
                    onShuffle={handleShuffle} index={i} />
                ))}
              </div>
              <div className="text-center mt-8">
                <button onClick={() => setStep("setup")} className="btn-secondary">← Try different options</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}