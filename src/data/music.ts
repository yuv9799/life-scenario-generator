export interface Playlist {
  id: string;
  name: string;
  mood: string;
  duration: string;
  cover: string;
  songs: string[];
  description: string;
}

export const musicSituations = [
  { id: "studying", label: "Studying", icon: "📚" },
  { id: "coding", label: "Coding", icon: "💻" },
  { id: "gym", label: "Gym", icon: "💪" },
  { id: "driving", label: "Driving", icon: "🚗" },
  { id: "rain", label: "Rain Day", icon: "🌧️" },
  { id: "late-night", label: "Late Night", icon: "🌙" },
  { id: "morning-walk", label: "Morning Walk", icon: "🚶" },
  { id: "focus", label: "Deep Focus", icon: "🎯" },
  { id: "relaxing", label: "Relaxing", icon: "🧘" },
  { id: "party", label: "Party", icon: "🎉" },
  { id: "sad", label: "Feeling Sad", icon: "😢" },
  { id: "motivated", label: "Motivated", icon: "🔥" },
];

export const playlists: Playlist[] = [
  {
    id: "pl1",
    name: "Deep Focus",
    mood: "Focus",
    duration: "2h 30m",
    cover: "/music/focus.jpg",
    songs: ["Weightless - Marconi Union", "Clair de Lune - Debussy", "Music for 18 Musicians - Steve Reich", "Gymnopédies - Satie", "Spiegel im Spiegel - Arvo Pärt"],
    description: "Ambient and classical music scientifically proven to enhance concentration"
  },
  {
    id: "pl2",
    name: "Chill Vibes",
    mood: "Relaxing",
    duration: "1h 45m",
    cover: "/music/chill.jpg",
    songs: ["Sunflower - Post Malone", "Heat Waves - Glass Animals", "Hotel California - Eagles", "Here Comes the Sun - Beatles", "Ocean Eyes - Billie Eilish"],
    description: "Laid-back tracks to melt your stress away"
  },
  {
    id: "pl3",
    name: "Workout Energy",
    mood: "Gym",
    duration: "1h 15m",
    cover: "/music/gym.jpg",
    songs: ["Till I Collapse - Eminem", "Eye of the Tiger - Survivor", "Stronger - Kanye West", "Lose Yourself - Eminem", "Power - Kanye West"],
    description: "High-energy beats to push through your workout"
  },
  {
    id: "pl4",
    name: "Rainy Day Melodies",
    mood: "Rain",
    duration: "2h 00m",
    cover: "/music/rain.jpg",
    songs: ["Raindrops Keep Fallin' - B.J. Thomas", "November Rain - Guns N' Roses", "Purple Rain - Prince", "Set Fire to the Rain - Adele", "Rhythm of the Rain - The Cascades"],
    description: "Perfect soundtrack for watching rain from your window"
  },
  {
    id: "pl5",
    name: "Late Night Sessions",
    mood: "Late Night",
    duration: "3h 00m",
    cover: "/music/late-night.jpg",
    songs: ["Blinding Lights - The Weeknd", "After Hours - The Weeknd", "Nightcall - Kavinsky", "Midnight City - M83", "Starboy - The Weeknd"],
    description: "Dark, atmospheric tracks for late night thinking"
  },
  {
    id: "pl6",
    name: "Morning Boost",
    mood: "Morning Walk",
    duration: "40m",
    cover: "/music/morning.jpg",
    songs: ["Walking on Sunshine - Katrina & The Waves", "Good Morning - John Legend", "Beautiful Day - U2", "Happy - Pharrell Williams", "Better Days - NEIKED"],
    description: "Start your day with positive energy"
  },
  {
    id: "pl7",
    name: "Party Anthems",
    mood: "Party",
    duration: "2h 15m",
    cover: "/music/party.jpg",
    songs: ["Uptown Funk - Bruno Mars", "Shape of You - Ed Sheeran", "Dance Monkey - Tones and I", "Levitating - Dua Lipa", "Don't Start Now - Dua Lipa"],
    description: "Non-stop bangers to get everyone dancing"
  },
  {
    id: "pl8",
    name: "Coding Mode",
    mood: "Coding",
    duration: "4h 00m",
    cover: "/music/coding.jpg",
    songs: ["Lo-fi Hip Hop Beats", "Synthwave Drive", "Ambient Electronic", "Jazzhop Mix", "Video Game Soundtracks"],
    description: "Lo-fi beats and electronic music for flow state coding"
  },
  {
    id: "pl9",
    name: "Road Trip Mix",
    mood: "Driving",
    duration: "3h 30m",
    cover: "/music/driving.jpg",
    songs: ["Life is a Highway - Rascal Flatts", "Drive - Incubus", "Born to Run - Bruce Springsteen", "Fast Car - Tracy Chapman", "I'm Gonna Be - The Proclaimers"],
    description: "Essential driving anthems for the open road"
  },
  {
    id: "pl10",
    name: "Study Mode",
    mood: "Studying",
    duration: "5h 00m",
    cover: "/music/study.jpg",
    songs: ["Lo-fi Study Beats", "Classical Piano Mix", "Nature Sounds", "White Noise Focus", "Ambient Study"],
    description: "Non-distracting background music for maximum retention"
  },
];

export function getPlaylistForMood(mood: string): Playlist[] {
  const shuffled = [...playlists].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}