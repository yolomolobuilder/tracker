"use client";

import { GlassSurface, GlassChip } from '@/components/ui/glass';
import { AmbientBackground, useGlassLegibility } from '@/components/ui/ambient-background';

// Mock Taylor Swift-style creator data for Pattern B demo
const mockCreator = {
  name: "Taylor Anderson",
  profession: "Director • Producer • Writer",
  portraitUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80",
  dominantColor: "#ec4899",
  metadata: [
    { label: "Born", value: "December 13, 1989" },
    { label: "Origin", value: "Nashville, TN" },
    { label: "Active", value: "2006 - Present" },
    { label: "Known For", value: "Emotional Storytelling" },
  ],
  categories: ["Drama", "Romance", "Musical", "Biography"],
  bio: "Taylor Anderson is an acclaimed director and producer known for creating emotionally resonant films that explore themes of love, loss, and personal growth. With a career spanning over 15 years, Taylor has directed numerous critically acclaimed works and has received multiple awards for outstanding achievement in cinema. Their unique visual style combines intimate character studies with sweeping cinematic landscapes.",
};

const mockWorks = [
  { title: "Midnight Dreams", year: "2024", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400" },
  { title: "Summer Nights", year: "2023", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400" },
  { title: "Winter's Tale", year: "2022", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400" },
  { title: "Autumn Leaves", year: "2021", image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400" },
  { title: "Spring Forward", year: "2020", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400" },
  { title: "Eternal Light", year: "2019", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400" },
];

export default function CreatorDemoPage() {
  const { Wrapper } = useGlassLegibility('high');

  return (
    <div className="relative min-h-screen w-full overflow-hidden pb-40">
      {/* Ambient Background */}
      <AmbientBackground 
        color={mockCreator.dominantColor} 
        imageUrl={mockCreator.portraitUrl}
        blurIntensity="lg"
      />

      <div className="relative z-10 px-6 pt-32">
        {/* Header */}
        <Wrapper>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-2">
            {mockCreator.name}
          </h1>
        </Wrapper>
        <p className="text-xl text-white/70 mb-8">{mockCreator.profession}</p>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
          {mockCreator.metadata.map((item, i) => (
            <GlassSurface key={i} variant="inset" className="p-4 rounded-2xl">
              <p className="text-xs text-white/50 uppercase tracking-wider">{item.label}</p>
              <p className="text-lg font-medium mt-1">{item.value}</p>
            </GlassSurface>
          ))}
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {mockCreator.categories.map((cat, i) => (
            <GlassChip key={i}>{cat}</GlassChip>
          ))}
        </div>

        {/* About Section */}
        <GlassSurface variant="base" className="p-6 mb-8">
          <h3 className="text-xl font-bold mb-3">About</h3>
          <p className="text-white/80 leading-relaxed">{mockCreator.bio}</p>
        </GlassSurface>

        {/* Works Grid */}
        <h3 className="text-2xl font-bold mb-4">Filmography</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mockWorks.map((work, i) => (
            <GlassCard key={i} {...work} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Reusable Work Card Component
function GlassCard({ title, year, image }: { title: string; year: string; image: string }) {
  return (
    <div className="group cursor-pointer">
      <div 
        className="aspect-[2/3] rounded-2xl bg-cover bg-center mb-2 transition-transform duration-300 group-hover:scale-105"
        style={{ backgroundImage: `url(${image})` }}
      />
      <h4 className="font-medium text-sm truncate">{title}</h4>
      <p className="text-xs text-white/50">{year}</p>
    </div>
  );
}
