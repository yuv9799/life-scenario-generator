export interface Destination {
  id: string;
  name: string;
  distance: string;
  travelTime: string;
  budget: string;
  description: string;
  thingsToDo: string[];
  bestTime: string;
  image: string;
  type: string;
}

export const travelSituations = [
  { id: "mountains", label: "Mountains", icon: "🏔️" },
  { id: "beach", label: "Beach", icon: "🏖️" },
  { id: "city", label: "City Break", icon: "🌆" },
  { id: "adventure", label: "Adventure", icon: "🧗" },
  { id: "one-day", label: "One Day Trip", icon: "☀️" },
  { id: "weekend", label: "Weekend Trip", icon: "🗓️" },
];

export const destinations: Destination[] = [
  { id: "d1", name: "Goa", distance: "500km", travelTime: "8h", budget: "₹15,000 - ₹25,000", description: "Beautiful beaches, water sports, and Portuguese heritage", thingsToDo: ["Beach hopping", "Water sports", "North Goa nightlife", "Old Goa churches"], bestTime: "Nov-Feb", image: "/travel/goa.jpg", type: "beach" },
  { id: "d2", name: "Manali", distance: "550km", travelTime: "10h", budget: "₹12,000 - ₹20,000", description: "Snow-capped mountains, pine forests, and adventure sports", thingsToDo: ["Solang Valley", "Rohtang Pass", "River rafting", "Trekking"], bestTime: "Oct-Jun", image: "/travel/manali.jpg", type: "mountains" },
  { id: "d3", name: "Jaipur", distance: "280km", travelTime: "4h", budget: "₹10,000 - ₹18,000", description: "The Pink City with majestic forts and vibrant bazaars", thingsToDo: ["Hawa Mahal", "Amber Fort", "City Palace", "Jal Mahal"], bestTime: "Oct-Mar", image: "/travel/jaipur.jpg", type: "city" },
  { id: "d4", name: "Rishikesh", distance: "240km", travelTime: "4h", budget: "₹8,000 - ₹15,000", description: "Yoga capital with river rafting and spiritual vibes", thingsToDo: ["River rafting", "Bungee jumping", "Beatles Ashram", "Laxman Jhula"], bestTime: "Sep-Jun", image: "/travel/rishikesh.jpg", type: "adventure" },
  { id: "d5", name: "Udaipur", distance: "660km", travelTime: "11h", budget: "₹12,000 - ₹22,000", description: "City of Lakes - the most romantic city in India", thingsToDo: ["Lake Pichola", "City Palace", "Saheliyon Ki Bari", "Sunset at Ambrai"], bestTime: "Oct-Mar", image: "/travel/udaipur.jpg", type: "city" },
  { id: "d6", name: "Kerala Backwaters", distance: "2000km", travelTime: "3h flight", budget: "₹20,000 - ₹35,000", description: "Tranquil backwaters, houseboats, and lush greenery", thingsToDo: ["Houseboat stay", "Alleppey backwaters", "Kumarakom bird sanctuary", "Cochin Fort"], bestTime: "Oct-Mar", image: "/travel/kerala.jpg", type: "beach" },
  { id: "d7", name: "Leh Ladakh", distance: "1000km", travelTime: "1h flight", budget: "₹25,000 - ₹40,000", description: "High-altitude desert with stunning landscapes", thingsToDo: ["Pangong Lake", "Khardung La Pass", "Magnetic Hill", "Monastery visits"], bestTime: "Jun-Sep", image: "/travel/leh.jpg", type: "adventure" },
  { id: "d8", name: "Coorg", distance: "260km", travelTime: "5h", budget: "₹10,000 - ₹18,000", description: "Scotland of India with coffee plantations and misty hills", thingsToDo: ["Coffee plantation tour", "Abbey Falls", "Tadiandamol trek", "Dubare elephant camp"], bestTime: "Oct-Jun", image: "/travel/coorg.jpg", type: "mountains" },
];