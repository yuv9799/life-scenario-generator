import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import BotNav from "@/components/BotNav";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "LifeGen — What are you feeling today?",
  description: "Describe your situation. Get perfect recommendations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProvider>
          <Navbar />
          <main style={{ paddingTop: "56px", paddingBottom: "72px" }}>
            {children}
          </main>
          <BotNav />
          <Toaster position="bottom-center" toastOptions={{
            style: {
              background: "var(--bg-card)",
              color: "var(--text)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius)",
              fontSize: "0.875rem",
            },
            duration: 2000,
          }} />
        </AppProvider>
      </body>
    </html>
  );
}