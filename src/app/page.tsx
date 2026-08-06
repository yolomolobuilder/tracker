import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-6">
      {/* Background */}
      <div className="fixed inset-0 z-[-1]">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-600/30 rounded-full blur-[120px]" />
      </div>

      <div className="text-center space-y-8 max-w-2xl">
        <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
          Glass Tracker
        </h1>
        <p className="text-xl text-white/70">
          iOS 26 Liquid Glass Media Tracking
        </p>
        
        <div className="flex flex-col gap-4 pt-8">
          <Link 
            href="/design-system"
            className="inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 active:scale-95 transition-transform"
          >
            View Design System
          </Link>
          
          <div className="flex gap-4 justify-center">
            <Link 
              href="/item-demo"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
            >
              Pattern A: Item Detail
            </Link>
            
            <Link 
              href="/creator-demo"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors"
            >
              Pattern B: Creator Page
            </Link>
          </div>
        </div>

        <div className="pt-12 text-sm text-white/50">
          <p>Phase 1: Movies Foundation</p>
          <p className="mt-2">
            Next.js 15 • Tailwind CSS • Framer Motion • Drizzle ORM • Supabase
          </p>
        </div>
      </div>
    </div>
  );
}
