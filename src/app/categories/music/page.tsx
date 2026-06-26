"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { musicSituations, getPlaylistForMood, Playlist } from "@/data/music";
import { useApp } from "@/context/AppContext";
import { FiRefreshCw, FiMusic } from "react-icons/fi";

export default function MusicPage() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [showResults, setShowResults] = useState(false);
  const { addToHistory } = useApp();

  const handleMoodSelect = (id: string) => {
    setSelectedMood(id);
    const results = getPlaylistForMood(id);
    setPlaylists(results);
    setShowResults(true);

    addToHistory({
      id: `hist-music-${Date.now()}`,
      type: "music",
      category: "Music",
      query: musicSituations.find(s => s.id === id)?.label || "",
      results: results.map(r => ({
        id: r.id, type: "music", title: r.name, description: r.description,
        savedAt: new Date()
      })),
      createdAt: new Date(),
    });
  };

  const handleShuffle = () => {
    setPlaylists(getPlaylistForMood(selectedMood || ""));
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-5xl mb-4 block">🎵</span>
          <h1 className="text-4xl font-bold mb-3">Music Recommendations</h1>
          <p className="text-lg text-[var(--text-secondary)]">What's your vibe right now?</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div key="moods" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto"
            >
              {musicSituations.map((s, i) => (
                <motion.button
                  key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => handleMoodSelect(s.id)}
                  className="glass-card p-4 text-center hover:border-[#10b981] transition-all"
                >
                  <span className="text-3xl block mb-2">{s.icon}</span>
                  <span className="font-medium text-sm">{s.label}</span>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-8 max-w-4xl mx-auto">
                <p className="text-lg">
                  Mood: <span className="font-bold gradient-text-primary">
                    {musicSituations.find(s => s.id === selectedMood)?.label}
                  </span>
                </p>
                <button onClick={handleShuffle} className="btn-secondary text-sm py-2 px-4">
                  <FiRefreshCw size={14} /> New Playlists
                </button>
              </div>
              <div className="recommendations-grid max-w-7xl mx-auto">
                {playlists.map((pl, i) => (
                  <motion.div key={pl.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }} className="glass-card overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center">
                      <FiMusic className="text-6xl text-white/30" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--card-bg)] to-transparent" />
                      <span className="absolute bottom-3 left-4 glass px-3 py-1 rounded-full text-xs font-medium">
                        {pl.duration}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-lg mb-1">{pl.name}</h3>
                      <p className="text-sm text-[var(--text-secondary)] mb-3">{pl.description}</p>
                      <div className="space-y-1">
                        {pl.songs.slice(0, 4).map((song, j) => (
                          <p key={j} className="text-xs text-[var(--text-secondary)] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                            {song}
                          </p>
                        ))}
                        {pl.songs.length > 4 && (
                          <p className="text-xs text-[#6366f1] font-medium">+{pl.songs.length - 4} more songs</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="text-center mt-8">
                <button onClick={() => { setShowResults(false); setSelectedMood(null); }} className="btn-secondary">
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