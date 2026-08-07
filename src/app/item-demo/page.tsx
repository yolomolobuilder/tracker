"use client"; // <--- CRITICAL: This line MUST be at the very top

import { PatternA_ItemDetail } from "@/components/patterns/pattern-a";
import { useGlassLegibility } from "@/hooks/use-glass-legibility";

// Mock Data for Taylor Swift Style Movie
const mockMovie = {
  title: "Eras Tour: The Movie",
  subtitle: "2023 • Music • 2h 48m",
  artworkUrl: "https://image.tmdb.org/t/p/original/5i6Yps9M5f8lL8l8l8l8l8l8l8.jpg", // Placeholder
  dominantColor: "#8b5cf6", // Violet
  cast: [
    { name: "Taylor Swift", role: "Self" },
    { name: "Sabrina Carpenter", role: "Opening Act" },
  ],
  crew: [
    { name: "Sam Wrench", role: "Director" },
  ],
};

export default function ItemDemoPage() {
  const { Wrapper } = useGlassLegibility({ complexity: 'high' });

  return (
    <PatternA_ItemDetail
      title={mockMovie.title}
      subtitle={mockMovie.subtitle}
      artworkUrl={mockMovie.artworkUrl}
      dominantColor={mockMovie.dominantColor}
      primaryActionLabel="Track Movie"
    >
      <div className="space-y-6">
        <section>
          <h3 className="text-lg font-bold text-white/90 mb-3">Top Cast</h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {mockMovie.cast.map((actor, i) => (
              <div key={i} className="min-w-[120px] p-3 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-medium text-sm">{actor.name}</p>
                <p className="text-xs text-white/50">{actor.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold text-white/90 mb-3">Crew</h3>
          <div className="grid grid-cols-2 gap-3">
            {mockMovie.crew.map((person, i) => (
              <div key={i} className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-medium text-sm">{person.name}</p>
                <p className="text-xs text-white/50">{person.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PatternA_ItemDetail>
  );
}
