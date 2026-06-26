"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface SavedItem {
  id: string;
  type: string;
  title: string;
  description: string;
  image?: string;
  reason?: string;
  rating?: number;
  savedAt: Date;
}

interface HistoryItem {
  id: string;
  type: string;
  category: string;
  query: string;
  results: SavedItem[];
  createdAt: Date;
}

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  favorites: SavedItem[];
  addToFavorites: (item: SavedItem) => void;
  removeFromFavorites: (id: string) => void;
  isFavorite: (id: string) => boolean;
  history: HistoryItem[];
  addToHistory: (item: HistoryItem) => void;
  clearHistory: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState<SavedItem[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved) setDarkMode(JSON.parse(saved));
    
    const savedFavs = localStorage.getItem("favorites");
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    
    const savedHistory = localStorage.getItem("history");
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const addToFavorites = (item: SavedItem) => {
    setFavorites(prev => [...prev, { ...item, savedAt: new Date() }]);
  };

  const removeFromFavorites = (id: string) => {
    setFavorites(prev => prev.filter(item => item.id !== id));
  };

  const isFavorite = (id: string) => {
    return favorites.some(item => item.id === id);
  };

  const addToHistory = (item: HistoryItem) => {
    setHistory(prev => [item, ...prev].slice(0, 50));
  };

  const clearHistory = () => setHistory([]);

  return (
    <AppContext.Provider value={{
      darkMode, toggleDarkMode,
      favorites, addToFavorites, removeFromFavorites, isFavorite,
      history, addToHistory, clearHistory
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}