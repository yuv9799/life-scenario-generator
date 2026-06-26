export interface Game {
  id: string;
  title: string;
  platform: string[];
  genre: string;
  rating: number;
  sessionLength: string;
  multiplayer: boolean;
  description: string;
  moodMatch: string;
  cover: string;
}

export const gameSituations = [
  { id: "pc", label: "PC Gaming", icon: "🖥️" },
  { id: "playstation", label: "PlayStation", icon: "🎮" },
  { id: "xbox", label: "Xbox", icon: "🎮" },
  { id: "mobile", label: "Mobile", icon: "📱" },
  { id: "multiplayer", label: "Multiplayer Fun", icon: "👥" },
  { id: "single", label: "Single Player", icon: "🧑" },
  { id: "quick", label: "30 Minutes", icon: "⏱️" },
  { id: "weekend", label: "Weekend Binge", icon: "🎯" },
];

export const games: Game[] = [
  { id: "g1", title: "The Witcher 3", platform: ["PC", "PlayStation", "Xbox"], genre: "RPG", rating: 9.5, sessionLength: "Long", multiplayer: false, description: "Open-world fantasy RPG with rich storytelling", moodMatch: "Deep immersive world for weekend binging", cover: "/games/witcher.jpg" },
  { id: "g2", title: "Elden Ring", platform: ["PC", "PlayStation", "Xbox"], genre: "Action RPG", rating: 9.6, sessionLength: "Long", multiplayer: true, description: "Masterpiece open-world action RPG", moodMatch: "Challenge yourself with an epic adventure", cover: "/games/elden-ring.jpg" },
  { id: "g3", title: "Stardew Valley", platform: ["PC", "Mobile"], genre: "Simulation", rating: 9.0, sessionLength: "Any", multiplayer: true, description: "Relaxing farming and life simulation", moodMatch: "Relaxing escape from stress", cover: "/games/stardew.jpg" },
  { id: "g4", title: "Grand Theft Auto V", platform: ["PC", "PlayStation", "Xbox"], genre: "Action", rating: 9.3, sessionLength: "Any", multiplayer: true, description: "Massive open-world crime adventure", moodMatch: "Fun with friends or solo chaos", cover: "/games/gta5.jpg" },
  { id: "g5", title: "Among Us", platform: ["PC", "Mobile"], genre: "Party", rating: 8.0, sessionLength: "Short", multiplayer: true, description: "Social deduction party game", moodMatch: "Quick fun with friends", cover: "/games/among-us.jpg" },
  { id: "g6", title: "Red Dead Redemption 2", platform: ["PC", "PlayStation", "Xbox"], genre: "Action", rating: 9.7, sessionLength: "Long", multiplayer: true, description: "Epic Western adventure", moodMatch: "Immersive story for long sessions", cover: "/games/rdr2.jpg" },
  { id: "g7", title: "Minecraft", platform: ["PC", "PlayStation", "Xbox", "Mobile"], genre: "Sandbox", rating: 9.2, sessionLength: "Any", multiplayer: true, description: "Endless creative building and exploration", moodMatch: "Unlimited creativity - play any way you want", cover: "/games/minecraft.jpg" },
  { id: "g8", title: "God of War Ragnarok", platform: ["PlayStation"], genre: "Action", rating: 9.6, sessionLength: "Long", multiplayer: false, description: "Epic Norse mythology adventure", moodMatch: "Cinematic masterpiece for a weekend", cover: "/games/gow.jpg" },
  { id: "g9", title: "Celeste", platform: ["PC", "Mobile"], genre: "Platformer", rating: 9.0, sessionLength: "Short", multiplayer: false, description: "Tough but fair platforming with a touching story", moodMatch: "Perfect short sessions with deep meaning", cover: "/games/celeste.jpg" },
  { id: "g10", title: "Fortnite", platform: ["PC", "PlayStation", "Xbox", "Mobile"], genre: "Battle Royale", rating: 8.5, sessionLength: "Short", multiplayer: true, description: "Free-to-play battle royale phenomenon", moodMatch: "Jump in for quick matches with friends", cover: "/games/fortnite.jpg" },
];

export function getGameRecommendations(platform: string, multiplayer: boolean, sessionLength: string): Game[] {
  let filtered = [...games];
  if (platform !== "any") filtered = filtered.filter(g => g.platform.some(p => p.toLowerCase() === platform.toLowerCase()));
  if (multiplayer) filtered = filtered.filter(g => g.multiplayer);
  if (sessionLength === "short") filtered = filtered.filter(g => g.sessionLength === "Short" || g.sessionLength === "Any");
  const shuffled = filtered.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 6);
}