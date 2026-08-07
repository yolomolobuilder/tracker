"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassSurface, GlassButton } from "@/components/ui/glass";
import { AmbientBackground } from "@/components/ui/ambient-background";
import { Star, Play, Info, Share2, MoreHorizontal, ChevronLeft } from "lucide-react";

// Mock Data for Taylor Swift / Movie Demo
const MOCK_DATA = {
  title: "Eras Tour: The Film",
  subtitle: "2023 • Concert Film • 2h 48m",
  poster: "https://image.tmdb.org/t/p/w500/qrwI6T8a7N95R95q5555555555.jpg", // Placeholder
  backdrop: "https://image.tmdb.org/t/p/original/9S50S2SjI7S50S2SjI7.jpg", // Placeholder
  color: "#8B5CF6",
  cast: [
    { name: "Taylor Swift", role: "Self" },
    { name: "Jack Antonoff", role: "Musician" },
  ],
};

export default function ItemDemoPage() {
  const [rating, setRating] = useState(0);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white pb-24">
      {/* Ambient Background */}
      <AmbientBackground src={MOCK_DATA.backdrop} dominantColor={MOCK_DATA.color} />

      {/* Navigation */}
      <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center p-6 PT-12">
        <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10">
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10">
            <Share2 size={18} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center mt-12 px-6">
        {/* Title Cluster */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight drop-shadow-lg mb-2">
            {MOCK_DATA.title}
          </h1>
          <p className="text-white/70 text-lg">{MOCK_DATA.subtitle}</p>
        </div>

        {/* Action Cluster */}
        <div className="flex items-center gap-6 mb-12">
          <GlassSurface variant="floating" className="w-14 h-14 !rounded-full flex items-center justify-center">
            <Info size={24} />
          </GlassSurface>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center shadow-2xl shadow-white/20"
          >
            <Play size={32} fill="black" className="ml-1" />
          </motion.button>

          <GlassSurface variant="floating" className="w-14 h-14 !rounded-full flex items-center justify-center">
            <Star size={24} />
          </GlassSurface>
        </div>

        {/* Rating Interaction */}
        <div className="mb-12">
          <p className="text-sm text-white/50 mb-2 uppercase tracking-wider">Your Rating</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className={`transition-all ${rating >= star ? 'text-yellow-400 scale-110' : 'text-white/30'}`}
              >
                <Star size={32} fill={rating >= star ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
        </div>

        {/* Cast Section */}
        <GlassSurface variant="elevated" className="w-full max-w-md p-6 mb-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-4">Top Cast</h3>
          <div className="space-y-4">
            {MOCK_DATA.cast.map((actor, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10" />
                <div>
                  <p className="font-medium">{actor.name}</p>
                  <p className="text-sm text-white/50">{actor.role}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassSurface>
      </div>
    </div>
  );
}
