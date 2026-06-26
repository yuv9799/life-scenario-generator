"use client";

import React from "react";
import Link from "next/link";
import { FiHeart, FiZap } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--card-border)] bg-[var(--card-bg)]/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎯</span>
              <span className="font-bold text-lg">
                <span className="gradient-text">Life</span>Gen
              </span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Stop scrolling. Tell us your situation and we'll decide everything for you.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-sm mb-4">Categories</h4>
            <ul className="space-y-2">
              {["Movies", "Food", "Music", "Books", "Games", "Travel"].map((cat) => (
                <li key={cat}>
                  <Link href={`/categories/${cat.toLowerCase()}`} className="text-sm text-[var(--text-secondary)] hover:text-[#6366f1] transition-colors">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-sm mb-4">Quick Tools</h4>
            <ul className="space-y-2">
              {[
                { href: "/surprise-me", label: "Surprise Me" },
                { href: "/fix-my-mood", label: "Fix My Mood" },
                { href: "/today-is", label: "Today Is..." },
                { href: "/i-have", label: "I Have..." },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-[var(--text-secondary)] hover:text-[#6366f1] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-sm mb-4">Your Space</h4>
            <ul className="space-y-2">
              {[
                { href: "/favorites", label: "Favorites" },
                { href: "/history", label: "History" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-[var(--text-secondary)] hover:text-[#6366f1] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-[var(--card-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-secondary)]">
            © 2026 LifeGen. Made with <FiHeart size={12} className="inline text-red-500" /> for decision-paralysis relief.
          </p>
          <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
            <FiZap size={12} className="text-yellow-500" /> Not a search engine — a decision maker.
          </p>
        </div>
      </div>
    </footer>
  );
}