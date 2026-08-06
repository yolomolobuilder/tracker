'use client';

import { useState } from 'react';
import { useTheme } from 'next-themes';
import { GlassSurface, GlassButton, GlassCard, GlassChip, GlassSheet } from '@/components/ui/glass';
import { AmbientBackground } from '@/components/ui/ambient-background';
import { Sun, Moon, Check } from 'lucide-react';

const samplePosters = [
  { 
    title: "Purple Nebula", 
    url: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800",
    color: "#8b5cf6"
  },
  { 
    title: "Ocean Sunset", 
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    color: "#f97316"
  },
  { 
    title: "Forest Mist", 
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
    color: "#22c55e"
  },
];

const buttonVariants = ['primary', 'secondary', 'icon'] as const;
const buttonSizes = ['sm', 'md', 'lg', 'circle'] as const;
const surfaceVariants = ['base', 'elevated', 'inset', 'floating'] as const;

export default function DesignSystemPage() {
  const { theme, setTheme } = useTheme();
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen w-full overflow-hidden pb-40">
      {/* Dynamic Background based on theme */}
      <div className={theme === 'dark' ? 'bg-black' : 'bg-gray-100'} />
      
      <div className="relative z-10 px-6 pt-12 pb-20 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold">Apple Glass Design System</h1>
          <p className="text-xl text-white/70 dark:text-white/70 text-gray-600">
            iOS 26 Liquid Glass UI Components
          </p>
          
          {/* Theme Toggle */}
          <div className="flex justify-center gap-4 pt-4">
            <GlassButton
              variant={theme === 'dark' ? 'primary' : 'secondary'}
              onClick={() => setTheme('dark')}
            >
              <Moon size={18} />
              Dark Mode
            </GlassButton>
            <GlassButton
              variant={theme === 'light' ? 'primary' : 'secondary'}
              onClick={() => setTheme('light')}
            >
              <Sun size={18} />
              Light Mode
            </GlassButton>
          </div>
        </div>

        {/* Surface Variants */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Glass Surfaces</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {surfaceVariants.map((variant) => (
              <GlassSurface key={variant} variant={variant} className="p-6 h-40">
                <h3 className="font-semibold capitalize">{variant}</h3>
                <p className="text-sm text-white/70 dark:text-white/70 text-gray-600 mt-2">
                  Variant: {variant}
                </p>
              </GlassSurface>
            ))}
          </div>
        </section>

        {/* Button Variants */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Glass Buttons</h2>
          
          {buttonVariants.map((variant) => (
            <div key={variant} className="mb-8">
              <h3 className="text-lg font-semibold mb-4 capitalize">{variant} Variant</h3>
              <div className="flex flex-wrap gap-4">
                {buttonSizes.map((size) => (
                  <GlassButton key={size} variant={variant} size={size}>
                    {size === 'circle' ? '' : size.toUpperCase()}
                    {size === 'circle' && <Check size={20} />}
                  </GlassButton>
                ))}
              </div>
            </div>
          ))}
          
          {/* Disabled State */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Disabled State</h3>
            <div className="flex flex-wrap gap-4">
              <GlassButton disabled>Disabled Primary</GlassButton>
              <GlassButton variant="secondary" disabled>Disabled Secondary</GlassButton>
              <GlassButton variant="icon" disabled><Check size={20} /></GlassButton>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Glass Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {samplePosters.map((poster) => (
              <GlassCard
                key={poster.title}
                imageSrc={poster.url}
                title={poster.title}
                subtitle="2024 • Drama"
                className="h-80"
              />
            ))}
          </div>
        </section>

        {/* Chips */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Glass Chips</h2>
          <div className="flex flex-wrap gap-3">
            <GlassChip>Default</GlassChip>
            <GlassChip active>Active</GlassChip>
            <GlassChip>Backlog</GlassChip>
            <GlassChip>In Progress</GlassChip>
            <GlassChip>Completed</GlassChip>
            <GlassChip>Dropped</GlassChip>
          </div>
        </section>

        {/* Ambient Background Demos */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Ambient Backgrounds</h2>
          <div className="space-y-6">
            {samplePosters.map((poster) => (
              <div key={poster.title} className="relative h-64 rounded-3xl overflow-hidden">
                <AmbientBackground 
                  color={poster.color}
                  imageUrl={poster.url}
                  blurIntensity="lg"
                />
                <div className="relative z-10 p-6">
                  <h3 className="text-2xl font-bold">{poster.title}</h3>
                  <p className="text-white/70">Color: {poster.color}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sheet Demo */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Glass Sheet (Modal)</h2>
          <GlassButton onClick={() => setActiveDemo('sheet')}>
            Open Sheet
          </GlassButton>
          
          <GlassSheet 
            isOpen={activeDemo === 'sheet'} 
            onClose={() => setActiveDemo(null)}
            className="p-6"
          >
            <h3 className="text-2xl font-bold mb-4">Glass Sheet Modal</h3>
            <p className="text-white/70 mb-6">
              This is a bottom sheet modal with glass morphism effects.
              Click outside or swipe down to close.
            </p>
            <GlassButton onClick={() => setActiveDemo(null)} className="w-full">
              Close Sheet
            </GlassButton>
          </GlassSheet>
        </section>

        {/* Typography & Legibility */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Text Protection</h2>
          <div className="relative h-64 rounded-3xl overflow-hidden mb-6">
            <AmbientBackground 
              color="#ec4899"
              imageUrl="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800"
              blurIntensity="md"
            />
            <div className="relative z-10 p-6 flex flex-col gap-4">
              <p className="text-3xl font-bold glass-text-protection">
                Protected Text (High Contrast)
              </p>
              <p className="text-xl glass-text-protection">
                Medium complexity background with gradient mesh
              </p>
              <p className="text-lg glass-text-protection">
                WCAG AA compliant over any artwork
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
