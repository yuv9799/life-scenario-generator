"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { movies } from "@/data/movies";
import { foodItems } from "@/data/food";
import { playlists } from "@/data/music";
import { books } from "@/data/books";
import RecommendationCard from "@/components/RecommendationCard";
import { FiRefreshCw } from "react-icons/fi";

const moods = [
  { id: "happy", label: "Happy", icon: "😊", color: "from-yellow-400 to-orange-500" },
  { id: "sad", label: "Sad", icon: "😢", color: "from-blue-400 to-blue-600" },
  { id: "lonely", label: "Lonely", icon: "😔", color: "from-purple-400 to-purple-600" },
  { id: "heartbroken", label: "Heartbroken", icon: "💔", color: "from-pink-400 to-rose-600" },
  { id: "burned-out", label: "Burned Out", icon: "😩", color: "from-gray-400 to-gray-600" },
  { id: "excited", label: "Excited", icon: "🤩", color: "from-green-400 to-emerald-600" },
  { id: "motivated", label: "Motivated", icon: "🔥", color: "from-red-400 to-red-600" },
  { id: "anxious", label: "Anxious", icon: "😰", color: "from-teal-400 to-cyan-600" },
];

export default function FixMyMoodPage() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [results, setResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleMoodSelect = (id: string) => {
    setSelectedMood(id);
    const picks = [
      { ...movies.sort(() => Math.random() - 0.5)[0], _type: "movie" },
      { ...playlists.sort(() => Math.random() - 0.5)[0], _type: "music" },
      { ...books.sort(() => Math.random() - 0.5)[0], _type: "book" },
      { ...foodItems.sort(() => Math.random() - 0.5)[0], _type: "food", title: foodItems[0].name },
    ];
    setResults(picks);
    setShowResults(true);
  };

  const getQuote = (mood: string) => {
    const quotes: Record<string, string> = {
      happy: "Happiness is not by chance, but by choice. Enjoy every moment!",
      sad: "This too shall pass. Better days are coming your way.",
      lonely: "You are never alone. The universe is on your side.",
      heartbroken: "The only way out is through. And you are stronger than you know.",
      "burned-out": "Rest is not a luxury, it's a necessity. Take a break.",
      excited: "Channel that energy into something amazing today!",
      motivated: "There's no limit to what you can achieve. Go get it!",
      anxious: "Breathe. You've got this. One step at a time.",
    };
    return quotes[mood] || "You've got this!";
  };

  const getChallenge = (mood: string) => {
    const challenges: Record<string, string> = {
      happy: "Share your happiness - compliment a stranger today",
      sad: "Write down 3 things you're grateful for",
      lonely: "Call or text a friend you haven't spoken to in a while",
      heartbroken: "Do something kind for yourself today",
      "burned-out": "Take a 15-minute walk without your phone",
      excited: "Start that project you've been putting off",
      motivated: "Write down 5 big goals and the first step for each",
      anxious: "Try 5 minutes of deep breathing exercises",
    };
    return challenges[mood] || "Take a deep breath and smile";
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-5xl mb-4 block">🩹</span>
          <h1 className="text-4xl font-bold mb-3">Fix My Mood</h1>
          <p className="text-lg text-[var(--text-secondary)]">How are you feeling right now?</p>
        </motion.div>

        {!showResults ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {moods.map((mood, i) => (
              <motion.button key={mood.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => handleMoodSelect(mood.id)}
                className={`glass-card p-6 text-center bg-gradient-to-br ${mood.color} text-white border-0 hover:shadow-xl transition-all`}>
                <span className="text-5xl block mb-3">{mood.icon}</span>
                <span className="font-semibold text-lg">{mood.label}</span>
              </motion.button>
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="max-w-3xl mx-auto mb-8">
              <div className="glass-card p-6 text-center mb-8">
                <span className="text-4xl block mb-3">{moods.find(m => m.id === selectedMood)?.icon}</span>
                <p className="text-xl font-bold mb-2">&ldquo;{getQuote(selectedMood || "")}&rdquo;</p>
                <div className="mt-4 p-4 rounded-xl bg-[var(--card-hover)]">
                  <p className="text-sm font-medium text-[#6366f1] mb-1">🎯 Small Challenge</p>
                  <p className="text-sm">{getChallenge(selectedMood || "")}</p>
                </div>
              </div>

              <p className="text-center text-lg mb-6">Here's what we recommend for you:</p>
              <button onClick={() => { setShowResults(false); setSelectedMood(null); }} className="btn-secondary mx-auto block mb-8">
                ← Pick a different mood
              </button>
            </div>
            <div className="recommendations-grid">
              {results.map((item, i) => (
                <RecommendationCard
                  key={`mood-${item.id}`}
                  id={`mood-${item._type}-${item.id}`}
                  type={item._type}
                  title={item.title || item.name}
                  description={item.description}
                  reason={item.moodMatch || "Matches your mood!"}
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