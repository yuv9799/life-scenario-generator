export interface Book {
  id: string;
  title: string;
  author: string;
  pages: number;
  rating: number;
  description: string;
  cover: string;
  genre: string;
  moodMatch: string;
}

export const bookSituations = [
  { id: "beginner", label: "Beginner Reader", icon: "📖" },
  { id: "short", label: "Only 20 minutes daily", icon: "⏱️" },
  { id: "self-improvement", label: "Self-Improvement", icon: "📈" },
  { id: "fiction", label: "Love Fiction", icon: "📚" },
  { id: "learn", label: "I want to learn something", icon: "🧠" },
  { id: "emotional", label: "Feeling Emotional", icon: "💭" },
  { id: "thriller", label: "Thriller", icon: "🔪" },
  { id: "classic", label: "Classic Literature", icon: "📜" },
  { id: "short-book", label: "Short Book", icon: "📕" },
];

export const books: Book[] = [
  { id: "b1", title: "Atomic Habits", author: "James Clear", pages: 320, rating: 4.8, description: "An easy and proven way to build good habits and break bad ones.", cover: "/books/atomic-habits.jpg", genre: "Self-Help", moodMatch: "Perfect for self-improvement and building better routines" },
  { id: "b2", title: "The Alchemist", author: "Paulo Coelho", pages: 197, rating: 4.5, description: "A magical fable about following your dream.", cover: "/books/alchemist.jpg", genre: "Fiction", moodMatch: "Inspiring and short - great for beginners" },
  { id: "b3", title: "To Kill a Mockingbird", author: "Harper Lee", pages: 281, rating: 4.8, description: "A gripping tale of racial injustice in the American South.", cover: "/books/mockingbird.jpg", genre: "Classic", moodMatch: "A timeless classic that everyone should read" },
  { id: "b4", title: "The Psychology of Money", author: "Morgan Housel", pages: 256, rating: 4.6, description: "Timeless lessons on wealth, greed, and happiness.", cover: "/books/psychology-money.jpg", genre: "Finance", moodMatch: "Learn valuable life lessons about money" },
  { id: "b5", title: "Sapiens", author: "Yuval Noah Harari", pages: 443, rating: 4.7, description: "A brief history of humankind.", cover: "/books/sapiens.jpg", genre: "History", moodMatch: "Mind-expanding - you'll learn something incredible" },
  { id: "b6", title: "The Silent Patient", author: "Alex Michaelides", pages: 325, rating: 4.4, description: "A thriller about a woman who shoots her husband and then never speaks again.", cover: "/books/silent-patient.jpg", genre: "Thriller", moodMatch: "Edge-of-your-seat thriller you won't put down" },
  { id: "b7", title: "The Little Prince", author: "Antoine de Saint-Exupéry", pages: 96, rating: 4.5, description: "A poetic tale of a young prince's journey through the universe.", cover: "/books/little-prince.jpg", genre: "Classic", moodMatch: "Short, emotional, and beautiful - perfect for 20 minutes" },
  { id: "b8", title: "1984", author: "George Orwell", pages: 328, rating: 4.7, description: "A dystopian novel about totalitarianism and surveillance.", cover: "/books/1984.jpg", genre: "Classic", moodMatch: "Thought-provoking and eerily relevant" },
  { id: "b9", title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", pages: 224, rating: 4.3, description: "A counterintuitive approach to living a good life.", cover: "/books/subtle-art.jpg", genre: "Self-Help", moodMatch: "Refreshingly honest take on self-improvement" },
  { id: "b10", title: "Normal People", author: "Sally Rooney", pages: 273, rating: 4.1, description: "A story of love, friendship, and class in modern Ireland.", cover: "/books/normal-people.jpg", genre: "Fiction", moodMatch: "Emotional and deeply relatable" },
  { id: "b11", title: "The Hobbit", author: "J.R.R. Tolkien", pages: 310, rating: 4.8, description: "A fantasy adventure about a hobbit who finds a ring.", cover: "/books/hobbit.jpg", genre: "Fantasy", moodMatch: "Magical adventure when you need to escape reality" },
  { id: "b12", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", pages: 499, rating: 4.4, description: "An exploration of the two systems that drive the way we think.", cover: "/books/thinking.jpg", genre: "Psychology", moodMatch: "Fascinating insights about how your mind works" },
];

export function getBookRecommendations(situation: string): Book[] {
  const shuffled = [...books].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 6);
}