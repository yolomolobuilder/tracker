import { GlassSurface, GlassButton, GlassChip } from '@/components/ui/glass';
import { AmbientBackground, useGlassLegibility } from '@/components/ui/ambient-background';
import { Share2, MoreHorizontal, Star, Play, Info, Heart } from 'lucide-react';

// Mock Taylor Swift-style data for Pattern A demo
const mockMovie = {
  title: "Midnight Dreams",
  subtitle: "2024 • Drama • 2h 34m",
  posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
  backdropUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&q=80",
  dominantColor: "#8b5cf6",
  rating: 8.7,
  status: "in_progress",
  progress: 45,
};

const mockCast = [
  { name: "Emma Stone", role: "Sarah Mitchell", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200" },
  { name: "Ryan Gosling", role: "James Carter", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200" },
  { name: "Margot Robbie", role: "Lisa Chen", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200" },
  { name: "Timothée Chalamet", role: "David Park", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200" },
];

export default function ItemDemoPage() {
  const { Wrapper } = useGlassLegibility('high');

  return (
    <div className="relative min-h-screen w-full overflow-hidden pb-40">
      {/* Ambient Background */}
      <AmbientBackground 
        color={mockMovie.dominantColor} 
        imageUrl={mockMovie.backdropUrl}
        blurIntensity="lg"
      />

      {/* Floating Controls */}
      <div className="relative z-20 flex justify-between items-center p-6 pt-12">
        <GlassSurface variant="floating" className="w-12 h-12 !rounded-full flex items-center justify-center cursor-pointer">
          <button aria-label="Back" className="text-white">←</button>
        </GlassSurface>
        <div className="flex gap-3">
          <GlassSurface variant="floating" className="w-12 h-12 !rounded-full flex items-center justify-center cursor-pointer">
            <Share2 size={20} className="text-white" />
          </GlassSurface>
          <GlassSurface variant="floating" className="w-12 h-12 !rounded-full flex items-center justify-center cursor-pointer">
            <MoreHorizontal size={20} className="text-white" />
          </GlassSurface>
        </div>
      </div>

      {/* Centered Action Cluster */}
      <div className="relative z-10 flex flex-col items-center mt-8 gap-6 px-6">
        <Wrapper>
          <h1 className="text-4xl md:text-5xl font-bold text-center tracking-tight drop-shadow-lg">
            {mockMovie.title}
          </h1>
        </Wrapper>
        <p className="text-white/70 text-lg">{mockMovie.subtitle}</p>

        <div className="flex items-center gap-4 mt-4">
          <GlassSurface variant="floating" className="w-14 h-14 !rounded-full flex items-center justify-center cursor-pointer">
            <Info size={24} className="text-white" />
          </GlassSurface>
          
          <GlassButton 
            variant="primary" 
            size="circle"
            className="!w-20 !h-20"
          >
            <Play size={32} fill="black" className="ml-1" />
          </GlassButton>

          <GlassSurface variant="floating" className="w-14 h-14 !rounded-full flex items-center justify-center cursor-pointer">
            <Heart size={24} className="text-white" />
          </GlassSurface>
        </div>

        {/* Rating Display */}
        <div className="flex items-center gap-2 mt-2">
          <Star className="text-yellow-400 fill-yellow-400" size={20} />
          <span className="text-xl font-semibold">{mockMovie.rating}</span>
          <span className="text-white/50">/ 10</span>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div className="relative z-10 mt-12 px-6 space-y-6">
        {/* Latest/Next Card */}
        <GlassSurface variant="elevated" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Continue Watching
            </h3>
            <GlassChip>45% Complete</GlassChip>
          </div>
          
          <div className="flex gap-4">
            <div 
              className="w-32 h-20 rounded-xl bg-cover bg-center flex-shrink-0"
              style={{ backgroundImage: `url(${mockMovie.posterUrl})` }}
            />
            <div className="flex-1">
              <p className="text-white/80 text-sm mb-2">
                You're 45 minutes into this captivating drama...
              </p>
              <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full"
                  style={{ width: `${mockMovie.progress}%` }}
                />
              </div>
            </div>
          </div>
        </GlassSurface>

        {/* Cast Section */}
        <GlassSurface variant="base" className="p-6">
          <h3 className="text-xl font-bold mb-4">Cast & Crew</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mockCast.map((person, i) => (
              <div key={i} className="text-center">
                <div 
                  className="w-20 h-20 mx-auto rounded-full bg-cover bg-center mb-2 border-2 border-white/20"
                  style={{ backgroundImage: `url(${person.image})` }}
                />
                <p className="text-sm font-medium">{person.name}</p>
                <p className="text-xs text-white/50">{person.role}</p>
              </div>
            ))}
          </div>
        </GlassSurface>

        {/* Status Actions */}
        <GlassSurface variant="base" className="p-6">
          <h3 className="text-xl font-bold mb-4">Your Status</h3>
          <div className="flex flex-wrap gap-3">
            <GlassChip active>In Progress</GlassChip>
            <GlassChip>Backlog</GlassChip>
            <GlassChip>Completed</GlassChip>
            <GlassChip>Dropped</GlassChip>
          </div>
        </GlassSurface>
      </div>
    </div>
  );
}
