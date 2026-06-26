"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";

const links = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Categories" },
  { href: "/moments", label: "Moments" },
  { href: "/surprise-me", label: "Surprise Me" },
  { href: "/favorites", label: "Saved" },
  { href: "/history", label: "History" },
];

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useApp();
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          background: "var(--bg-card)",
          borderBottom: "1px solid var(--border-light)",
          height: "56px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "100%", padding: "0 1rem" }}>
          <Link href="/" style={{ fontWeight: 700, fontSize: "1.125rem", letterSpacing: "-0.03em" }}>
            LifeGen
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const active = path === link.href;
              return (
                <Link key={link.href} href={link.href}
                  style={{
                    padding: "0.375rem 0.75rem", borderRadius: "8px", fontSize: "0.8125rem",
                    fontWeight: active ? "600" : "400",
                    color: active ? "var(--accent)" : "var(--text-secondary)",
                    background: active ? "var(--bg-secondary)" : "transparent",
                  }}
                >{link.label}</Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <button onClick={toggleDarkMode} style={{ padding: "0.375rem", borderRadius: "50%", color: "var(--text-secondary)" }}
              className="hover:bg-[var(--bg-secondary)]">
              {darkMode ? <FiSun size={16} /> : <FiMoon size={16} />}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" style={{ padding: "0.375rem", color: "var(--text)" }}>
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            style={{ position: "fixed", top: "56px", left: 0, right: 0, zIndex: 49, background: "var(--bg-card)", borderBottom: "1px solid var(--border-light)", padding: "0.5rem 1rem" }}>
            <div className="flex flex-col gap-0.5">
              {links.map((link) => {
                const active = path === link.href;
                return (
                  <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                    style={{ padding: "0.625rem 0.75rem", borderRadius: "8px", fontSize: "0.9375rem", fontWeight: active ? "600" : "400", color: active ? "var(--accent)" : "var(--text)", background: active ? "var(--bg-secondary)" : "transparent" }}
                  >{link.label}</Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}