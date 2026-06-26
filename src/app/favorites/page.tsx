"use client";

import React from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import RecommendationCard from "@/components/RecommendationCard";
import Link from "next/link";
import { FiHeart } from "react-icons/fi";

export default function FavoritesPage() {
  const { favorites } = useApp();

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-5xl mb-4 block">❤️</span>
          <h1 className="text-4xl font-bold mb-3">Your Favorites</h1>
          <p className="text-lg text-[var(--text-secondary)]">Saved recommendations for later</p>
        </motion.div>

        {favorites.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <FiHeart size={64} className="mx-auto mb-6 text-[var(--text-secondary)] opacity-50" />
            <h2 className="text-2xl font-bold mb-3">No favorites yet</h2>
            <p className="text-[var(--text-secondary)] mb-8">Save recommendations by clicking the heart icon on any card</p>
            <Link href="/categories" className="btn-primary">Browse Categories</Link>
          </motion.div>
        ) : (
          <div className="recommendations-grid">
            {favorites.map((item, i) => (
              <RecommendationCard
                key={`fav-${item.id}`}
                id={item.id}
                type={item.type}
                title={item.title}
                description={item.description}
                reason={item.reason}
                rating={item.rating}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}