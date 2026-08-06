'use client';

import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';

interface AmbientBackgroundProps {
  color: string;
  imageUrl?: string;
  blurIntensity?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const blurMap = {
  sm: 'blur-40px',
  md: 'blur-80px',
  lg: 'blur-100px',
  xl: 'blur-120px',
};

/**
 * iOS 26 Ambient Background Component
 * Creates the dissolving gradient effect from artwork
 */
export function AmbientBackground({ 
  color, 
  imageUrl, 
  blurIntensity = 'md',
  className 
}: AmbientBackgroundProps) {
  const blurClass = blurMap[blurIntensity];

  return (
    <div className={cn('absolute inset-0 z-0 overflow-hidden', className)}>
      {/* Base Image Layer */}
      {imageUrl && (
        <div
          className={cn(
            'absolute inset-0 bg-cover bg-center transition-colors duration-1000',
            blurClass
          )}
          style={{ 
            backgroundImage: `url(${imageUrl})`,
            transform: 'scale(1.2)',
          }}
        />
      )}
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Ambient Color Glow */}
      <div
        className="absolute inset-0 transition-colors duration-1000"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${color} 0%, transparent 60%)`,
          opacity: 0.4,
          filter: 'blur(80px)',
          zIndex: -1,
        }}
      />
    </div>
  );
}

/**
 * Glass Text Protection Hook
 * Ensures WCAG AA contrast over complex backgrounds
 */
export function useGlassLegibility(complexity: 'low' | 'medium' | 'high' = 'medium') {
  const meshStyle = useMemo(() => {
    const opacityMap = { low: 0.2, medium: 0.4, high: 0.6 };
    return {
      background: `radial-gradient(circle at 50% 50%, rgba(0,0,0,${opacityMap[complexity]}) 0%, rgba(0,0,0,0) 70%)`,
      backdropFilter: 'blur(2px)',
    };
  }, [complexity]);

  const Wrapper = ({ 
    children, 
    className 
  }: { 
    children: React.ReactNode; 
    className?: string;
  }) => (
    <div
      className={cn(
        'relative inline-block rounded-xl px-3 -mx-3 py-1',
        className
      )}
      style={meshStyle}
    >
      {children}
    </div>
  );

  return { Wrapper, style: meshStyle };
}
