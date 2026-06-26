"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiGrid, FiHeart, FiZap } from "react-icons/fi";

const items = [
  { href: "/", icon: FiHome, label: "Home" },
  { href: "/categories", icon: FiGrid, label: "Explore" },
  { href: "/surprise-me", icon: FiZap, label: "Surprise" },
  { href: "/favorites", icon: FiHeart, label: "Saved" },
];

export default function BotNav() {
  const path = usePathname();

  return (
    <nav className="bottom-nav md:hidden">
      <div className="flex items-center justify-around py-2">
        {items.map((item) => {
          const active = path === item.href;
          return (
            <Link key={item.href} href={item.href} className="flex flex-col items-center gap-0.5 px-4 py-1">
              <item.icon size={22} style={{ color: active ? "var(--accent)" : "var(--text-tertiary)" }} />
              <span style={{ fontSize: "0.625rem", fontWeight: active ? "600" : "400", color: active ? "var(--accent)" : "var(--text-tertiary)" }}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}