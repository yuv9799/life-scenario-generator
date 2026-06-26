"use client";

import React from "react";
import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { movies } from "@/data/movies";
import { playlists } from "@/data/music";
import { books } from "@/data/books";
import { FiRefreshCw, FiArrowLeft } from "react-icons/fi";
import RecommendationCard from "@/components/RecommendationCard";

const momentData: Record<string, { emoji: string; title: string; desc: string }> = {
  exams: { emoji: "🎓", title: "Finished Exams", desc: "You made it! Time to celebrate and unwind." },
  rain: { emoji: "🌧️", title: "Rainy Evening", desc: "Perfect weather for cozy activities." },
  weekend: { emoji: "🎉", title: "Weekend", desc: "Two days of freedom. Make them count." },
  heartbreak: { emoji: "💔", title: "Heartbreak", desc: "Take it easy. Better days are coming." },
  birthday: { emoji: "🎂", title: "Birthday", desc: "It's your day! Celebrate yourself." },
  burnout: { emoji: "😩", title: "Burnout", desc: "Time to recharge and rest." },
  date: { emoji: "💑", title: "Date Night", desc: "Set the mood for a perfect evening." },
  alone: { emoji: "🏠", title: "Home Alone", desc: "Enjoy your own company." },
  "late-night": { emoji: "🌙", title: "Late Night", desc: "The world is quiet. Time for you." },
  motivated: { emoji: "🔥", title: "Feeling Motivated", desc: "Channel that energy!" },
  bored: { emoji: "🥱", title: "I'm Bored", desc: "Let's fix that right now." },
  sick: { emoji: "🤒", title: "Feeling Sick", desc: "Rest and comfort are priorities." },
};

export default function MomentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const moment = momentData[id] || { emoji: "🎯", title: "Moment", desc: "Find something perfect" };
  const [moviesList, setMoviesList] = React.useState(() => [...movies].sort(() => Math.random() - 0.5).slice(0, 3));
  const [playlistsList, setPlaylistsList] = React.useState(() => [...playlists].sort(() => Math.random() - 0.5).slice(0, 2));
  const [booksList, setBooksList] = React.useState(() => [...books].sort(() => Math.random() - 0.5).slice(0, 2));

  const shuffleAll = () => {
    setMoviesList([...movies].sort(() => Math.random() - 0.5).slice(0, 3));
    setPlaylistsList([...playlists].sort(() => Math.random() - 0.5).slice(0, 2));
    setBooksList([...books].sort(() => Math.random() - 0.5).slice(0, 2));
  };

  return (
    <div className="content-section" style={{ paddingTop: "1.5rem" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <button onClick={() => router.back()} className="apple-button-ghost" style={{ marginBottom: "1rem", padding: "0.375rem 0" }}>
          <FiArrowLeft size={16} /> Back
        </button>

        <div className="flex items-center gap-3 mb-1">
          <span style={{ fontSize: "2.5rem" }}>{moment.emoji}</span>
          <h1 className="hero-title" style={{ fontSize: "1.75rem" }}>{moment.title}</h1>
        </div>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", marginBottom: "1.5rem" }}>{moment.desc}</p>

        <button onClick={shuffleAll} className="apple-button mb-8">
          <FiRefreshCw size={14} /> Shuffle All
        </button>

        <div className="mb-6">
          <h2 className="section-title mb-3">🎬 Perfect for Tonight</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {moviesList.map((m, i) => (
              <RecommendationCard key={m.id} id={m.id} type="movie" title={m.title}
                description={m.description} reason={m.moodMatch} rating={m.rating}
                tags={m.genres} metadata={[{ label: "Year", value: String(m.year) }]} index={i} />
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="section-title mb-3">🎵 Your Soundtrack</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {playlistsList.map((p, i) => (
              <div key={p.id} className="apple-card" style={{ padding: "1rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "8px", background: "#34c759", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                  🎵
                </div>
                <div>
                  <h3 className="card-title">{p.name}</h3>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-tertiary)" }}>{p.mood} • {p.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="section-title mb-3">📚 Book Escape</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {booksList.map((b, i) => (
              <RecommendationCard key={b.id} id={b.id} type="book" title={b.title}
                description={b.description} reason={b.moodMatch} rating={b.rating}
                tags={[b.genre]} metadata={[{ label: "Author", value: b.author }]} index={i} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}