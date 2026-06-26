"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiHeart, FiShare2, FiShuffle, FiStar, FiBookmark } from "react-icons/fi";
import { useApp } from "@/context/AppContext";
import toast from "react-hot-toast";

interface CardProps {
  id: string;
  type: string;
  title: string;
  description: string;
  image?: string;
  reason?: string;
  rating?: number;
  tags?: string[];
  metadata?: { label: string; value: string }[];
  onShuffle?: () => void;
  index?: number;
}

const typeGradients: Record<string, string> = {
  movie: "from-[#6366f1] via-[#4f46e5] to-[#4338ca]",
  food: "from-[#f59e0b] via-[#d97706] to-[#b45309]",
  music: "from-[#10b981] via-[#059669] to-[#047857]",
  book: "from-[#8b5cf6] via-[#7c3aed] to-[#6d28d9]",
  game: "from-[#f43f5e] via-[#e11d48] to-[#be123c]",
  travel: "from-[#06b6d4] via-[#0891b2] to-[#0e7490]",
};

const typeIcons: Record<string, string> = {
  movie: "🎬", food: "🍕", music: "🎵", book: "📚", game: "🎮", travel: "✈️",
};

export default function RecommendationCard({
  id, type, title, description, reason, rating, tags, metadata, onShuffle, index = 0
}: CardProps) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useApp();
  const saved = isFavorite(id);
  const gradient = typeGradients[type] || "from-[#6366f1] to-[#4f46e5]";

  const handleSave = () => {
    if (saved) {
      removeFromFavorites(id);
      toast.success("Removed from favorites", { icon: "💔" });
    } else {
      addToFavorites({ id, type, title, description, savedAt: new Date() });
      toast.success("Saved to favorites!", { icon: "❤️" });
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, text: `${title} - Recommended just for you!` });
      } else {
        await navigator.clipboard.writeText(`${title}\n${description}`);
        toast.success("Copied to clipboard!", { icon: "📋" });
      }
    } catch {}
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -2 }}
      className="group"
    >
      <div className="apple-card" style={{ overflow: "hidden" }}>
        {/* Top gradient banner */}
        <div
          style={{
            height: "120px",
            background: `linear-gradient(135deg, ${typeGradients[type]?.split(" ")[0]?.replace("from-", "")?.replace("[", "")?.replace("]", "") || "#6366f1"}, transparent)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <span style={{ fontSize: "3rem", opacity: 0.3 }}>{typeIcons[type] || "🎯"}</span>
          
          {/* Rating badge */}
          {rating && (
            <div
              style={{
                position: "absolute",
                top: "8px",
                right: "8px",
                background: "var(--bg-card)",
                padding: "0.125rem 0.5rem",
                borderRadius: "4px",
                fontSize: "0.6875rem",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: "0.25rem",
              }}
            >
              <FiStar size={10} fill="#ff9f0a" color="#ff9f0a" />
              {rating}/10
            </div>
          )}
        </div>

        <div style={{ padding: "0.875rem" }}>
          <h3 className="card-title" style={{ marginBottom: "0.25rem" }}>{title}</h3>
          
          {metadata && metadata.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginBottom: "0.5rem" }}>
              {metadata.map((m, i) => (
                <span key={i} className="badge">
                  {m.label}: {m.value}
                </span>
              ))}
            </div>
          )}

          <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", marginBottom: "0.5rem", lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {description}
          </p>

          {reason && (
            <div
              style={{
                padding: "0.5rem 0.625rem",
                borderRadius: "8px",
                background: "var(--bg-secondary)",
                marginBottom: "0.5rem",
                fontSize: "0.75rem",
                color: "var(--text-secondary)",
              }}
            >
              <span style={{ fontWeight: 600, color: "var(--accent)" }}>✨ {reason}</span>
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", paddingTop: "0.5rem", borderTop: "1px solid var(--border-light)" }}>
            <button onClick={handleSave} style={{ padding: "0.375rem", borderRadius: "6px", background: "none", border: "none", cursor: "pointer", color: saved ? "#ff375f" : "var(--text-tertiary)" }}>
              <FiHeart size={14} fill={saved ? "currentColor" : "none"} />
            </button>
            <button onClick={handleShare} style={{ padding: "0.375rem", borderRadius: "6px", background: "none", border: "none", cursor: "pointer", color: "var(--text-tertiary)" }}>
              <FiShare2 size={14} />
            </button>
            {onShuffle && (
              <button onClick={onShuffle} style={{ padding: "0.375rem", borderRadius: "6px", background: "none", border: "none", cursor: "pointer", color: "var(--text-tertiary)", marginLeft: "auto" }}>
                <FiShuffle size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}