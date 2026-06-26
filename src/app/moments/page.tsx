"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const moments = [
  { id: "exams", label: "Finished Exams", icon: "🎓", desc: "Time to celebrate", color: "#0071e3" },
  { id: "rain", label: "Rainy Evening", icon: "🌧️", desc: "Cozy vibes only", color: "#636366" },
  { id: "weekend", label: "Weekend", icon: "🎉", desc: "Make the most of it", color: "#ff9f0a" },
  { id: "heartbreak", label: "Heartbreak", icon: "💔", desc: "Take care of yourself", color: "#ff375f" },
  { id: "birthday", label: "Birthday", icon: "🎂", desc: "It's your day!", color: "#ff6482" },
  { id: "burnout", label: "Burnout", icon: "😩", desc: "Time to recharge", color: "#aeaeb2" },
  { id: "date", label: "Date Night", icon: "💑", desc: "Set the mood", color: "#ff375f" },
  { id: "alone", label: "Home Alone", icon: "🏠", desc: "Enjoy your own company", color: "#5856d6" },
  { id: "late-night", label: "Late Night", icon: "🌙", desc: "The world is quiet", color: "#007aff" },
  { id: "motivated", label: "Feeling Motivated", icon: "🔥", desc: "Channel that energy", color: "#ff9500" },
  { id: "bored", label: "I'm Bored", icon: "🥱", desc: "Let's fix that", color: "#8e8e93" },
  { id: "sick", label: "Feeling Sick", icon: "🤒", desc: "Comfort and rest", color: "#34c759" },
];

export default function MomentsPage() {
  return (
    <div className="content-section" style={{ paddingTop: "2rem" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="hero-title mb-2">Moments</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9375rem", marginBottom: "2rem" }}>
          Pick how you're feeling right now
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {moments.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Link href={`/moments/${m.id}`}>
              <div className="apple-card" style={{ padding: "1.25rem", textAlign: "center" }}>
                <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.5rem" }}>{m.icon}</span>
                <h3 className="card-title" style={{ fontSize: "0.875rem", marginBottom: "0.125rem" }}>{m.label}</h3>
                <p style={{ fontSize: "0.6875rem", color: "var(--text-tertiary)" }}>{m.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}