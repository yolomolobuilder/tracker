'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Compass, Library, Search } from 'lucide-react';
import { GlassSurface, GlassButton } from '../ui/glass';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/library', icon: Library, label: 'Library' },
  { href: '/search', icon: Search, label: 'Search' },
];

export function GlassTabBar() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-6 left-6 right-6 z-50">
      <GlassSurface 
        variant="elevated" 
        intensity="lg"
        className="h-20 rounded-[32px] flex items-center justify-around px-4"
      >
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center gap-1 p-2"
            >
              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  transition={{ 
                    type: 'spring', 
                    damping: 20, 
                    stiffness: 300,
                    mass: 0.5
                  }}
                  className="absolute inset-0 bg-white/20 rounded-2xl"
                />
              )}
              
              <Icon
                className={cn(
                  'w-6 h-6 transition-colors duration-300 relative z-10',
                  isActive ? 'text-white' : 'text-white/60'
                )}
              />
              
              <span
                className={cn(
                  'text-xs font-medium transition-colors duration-300 relative z-10',
                  isActive ? 'text-white' : 'text-white/60'
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </GlassSurface>
    </div>
  );
}

interface NowTrackingBarProps {
  title?: string;
  progress?: number;
  total?: number;
  posterUrl?: string;
  onContinue?: () => void;
}

/**
 * Now Tracking Mini-Bar
 * Shows currently in-progress item with quick actions
 */
export function NowTrackingBar({ 
  title = 'Dune: Part Two', 
  progress = 45, 
  total = 100,
  posterUrl,
  onContinue 
}: NowTrackingBarProps) {
  return (
    <div className="fixed bottom-28 left-6 right-6 z-40">
      <GlassSurface 
        variant="floating"
        className="h-16 rounded-[24px] flex items-center gap-4 px-4 pr-6"
      >
        {/* Poster Thumbnail */}
        <div 
          className="w-10 h-10 rounded-xl bg-cover bg-center flex-shrink-0"
          style={{ backgroundImage: `url(${posterUrl || 'https://via.placeholder.com/80'})` }}
        />
        
        {/* Info & Progress */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">{title}</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs text-white/70">{progress}%</span>
          </div>
        </div>
        
        {/* Quick Action Button */}
        <button
          onClick={onContinue}
          className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          <svg className="w-4 h-4 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </GlassSurface>
    </div>
  );
}
