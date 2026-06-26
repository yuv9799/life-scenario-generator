"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import Link from "next/link";
import { FiClock, FiTrash2, FiChevronRight, FiCalendar, FiArrowRight } from "react-icons/fi";

const typeConfig: Record<string, { icon: string; color: string }> = {
  movie: { icon: "🎬", color: "#0071e3" },
  food: { icon: "🍕", color: "#ff9f0a" },
  music: { icon: "🎵", color: "#34c759" },
  book: { icon: "📚", color: "#af52de" },
  game: { icon: "🎮", color: "#ff375f" },
  travel: { icon: "✈️", color: "#5ac8fa" },
};

export default function HistoryPage() {
  const { history, clearHistory } = useApp();

  // Group history by date
  const grouped = useMemo(() => {
    const groups: Record<string, typeof history> = {};
    
    history.forEach((item) => {
      const date = new Date(item.createdAt);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      let key: string;
      if (date.toDateString() === today.toDateString()) {
        key = "Today";
      } else if (date.toDateString() === yesterday.toDateString()) {
        key = "Yesterday";
      } else {
        key = date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
      }
      
      if (!groups[key]) groups[key] = [];
      groups[key].push(item);
    });
    
    return groups;
  }, [history]);

  const getRelativeTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="content-section" style={{ paddingTop: "1.5rem", maxWidth: "720px" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <FiClock size={20} style={{ color: "var(--accent)" }} />
              <h1 className="hero-title" style={{ fontSize: "1.5rem" }}>History</h1>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
              {history.length} {history.length === 1 ? "entry" : "entries"}
            </p>
          </div>
          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="apple-button-ghost"
              style={{ color: "#ff375f", fontSize: "0.8125rem", padding: "0.375rem 0.75rem" }}
            >
              <FiTrash2 size={14} /> Clear
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="apple-card"
            style={{
              padding: "3rem 2rem",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "var(--bg-secondary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.75rem",
                margin: "0 auto 1rem",
              }}
            >
              🕐
            </div>
            <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.5rem" }}>
              No history yet
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: "1.5rem", maxWidth: "280px", margin: "0 auto 1.5rem" }}>
              Your generated recommendations will show up here. Start exploring!
            </p>
            <Link href="/discover" className="apple-button">
              Discover Something
            </Link>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-6">
            {Object.entries(grouped).map(([dateLabel, items], groupIndex) => (
              <motion.div
                key={dateLabel}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: groupIndex * 0.05 }}
              >
                {/* Date header */}
                <div className="flex items-center gap-2 mb-3">
                  <FiCalendar size={14} style={{ color: "var(--text-tertiary)" }} />
                  <span style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {dateLabel}
                  </span>
                  <div style={{ flex: 1, height: "1px", background: "var(--border-light)" }} />
                </div>

                {/* History items */}
                <div className="flex flex-col gap-2">
                  {items.map((item, i) => {
                    const config = typeConfig[item.type] || { icon: "🎯", color: "#636366" };
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        <Link href={`/moments/${item.query.toLowerCase().replace(/\s+/g, "-")}`}>
                          <div
                            className="apple-card"
                            style={{
                              padding: "1rem 1.25rem",
                              display: "flex",
                              alignItems: "center",
                              gap: "0.875rem",
                              cursor: "pointer",
                            }}
                          >
                            {/* Icon */}
                            <div
                              style={{
                                width: "44px",
                                height: "44px",
                                borderRadius: "10px",
                                background: `${config.color}15`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "1.25rem",
                                flexShrink: 0,
                              }}
                            >
                              {config.icon}
                            </div>

                            {/* Content */}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div className="flex items-center gap-2 mb-0.5">
                                <span style={{ fontSize: "0.8125rem", fontWeight: 600, color: config.color }}>
                                  {item.category}
                                </span>
                                <span style={{ fontSize: "0.6875rem", color: "var(--text-tertiary)" }}>
                                  • {getRelativeTime(item.createdAt)}
                                </span>
                              </div>
                              <p style={{ fontSize: "0.8125rem", color: "var(--text-secondary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                &ldquo;{item.query}&rdquo;
                              </p>
                              {/* Result preview chips */}
                              {item.results.length > 0 && (
                                <div className="flex gap-1.5 mt-1.5" style={{ flexWrap: "wrap" }}>
                                  {item.results.slice(0, 3).map((r) => (
                                    <span
                                      key={r.id}
                                      style={{
                                        fontSize: "0.625rem",
                                        padding: "0.125rem 0.375rem",
                                        borderRadius: "4px",
                                        background: "var(--bg-secondary)",
                                        color: "var(--text-tertiary)",
                                        whiteSpace: "nowrap",
                                      }}
                                    >
                                      {r.title.length > 20 ? r.title.slice(0, 20) + "..." : r.title}
                                    </span>
                                  ))}
                                  {item.results.length > 3 && (
                                    <span style={{ fontSize: "0.625rem", color: "var(--accent)", fontWeight: 500 }}>
                                      +{item.results.length - 3} more
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Arrow */}
                            <FiChevronRight size={16} style={{ color: "var(--text-tertiary)", flexShrink: 0 }} />
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}