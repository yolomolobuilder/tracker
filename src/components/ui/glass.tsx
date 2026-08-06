'use client';

import React, { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  variant?: 'base' | 'elevated' | 'inset' | 'floating';
  intensity?: 'sm' | 'md' | 'lg';
  children?: ReactNode;
}

export const GlassSurface = React.forwardRef<HTMLDivElement, GlassProps>(
  ({ className, variant = 'base', intensity = 'md', children, ...props }, ref) => {
    const variants = {
      base: 'bg-glass-surface border-glass-border',
      elevated: 'bg-glass-elevated border-white/20 shadow-glass-float',
      inset: 'bg-black/20 border-white/5 shadow-glass-inset',
      floating: 'bg-white/10 border-white/15 backdrop-blur-2xl',
    };

    const blurs = {
      sm: 'backdrop-blur-sm',
      md: 'backdrop-blur-md',
      lg: 'backdrop-blur-xl',
    };

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          type: 'spring', 
          damping: 24, 
          stiffness: 300,
          mass: 1
        }}
        className={cn(
          'relative overflow-hidden rounded-[32px] border',
          variants[variant],
          blurs[intensity],
          'shadow-2xl',
          'before:absolute before:inset-0 before:bg-specular-top before:pointer-events-none before:opacity-50',
          'will-change-transform',
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
GlassSurface.displayName = 'GlassSurface';

// Button Variants
interface GlassButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'circle';
  active?: boolean;
  disabled?: boolean;
  children?: ReactNode;
}

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant = 'secondary', size = 'md', active, disabled, children, ...props }, ref) => {
    const baseStyles = cn(
      'flex items-center justify-center gap-2 font-medium',
      'backdrop-blur-md border transition-all duration-300',
      'will-change-transform',
      disabled && 'opacity-50 cursor-not-allowed',
      className
    );

    const variants = {
      primary: cn(
        'bg-white text-black border-white',
        'hover:bg-white/90 active:bg-white/80',
        'shadow-lg shadow-white/20'
      ),
      secondary: cn(
        'bg-white/10 text-white border-white/10',
        'hover:bg-white/20 active:bg-white/15',
        !active && 'hover:scale-[1.02] active:scale-[0.98]'
      ),
      icon: cn(
        'bg-white/10 text-white border-white/15',
        'hover:bg-white/20 active:bg-white/15'
      ),
    };

    const sizes = {
      sm: 'h-8 px-4 rounded-full text-xs',
      md: 'h-12 px-6 rounded-2xl text-sm',
      lg: 'h-14 px-8 rounded-2xl text-base',
      circle: cn(
        'rounded-full',
        variant === 'icon' ? 'w-12 h-12' : 'w-14 h-14'
      ),
    };

    return (
      <motion.button
        ref={ref}
        disabled={disabled}
        whileHover={!disabled && !active ? { scale: 1.05 } : undefined}
        whileTap={!disabled ? { scale: 0.95 } : undefined}
        transition={{ 
          type: 'spring', 
          damping: 20, 
          stiffness: 400,
          mass: 0.5
        }}
        className={cn(baseStyles, variants[variant], sizes[size])}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
GlassButton.displayName = 'GlassButton';

// Card Component
interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  imageSrc?: string;
  title?: string;
  subtitle?: string;
  children?: ReactNode;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, imageSrc, title, subtitle, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className={cn(
          'relative overflow-hidden rounded-3xl',
          'bg-glass-surface backdrop-blur-md',
          'border border-glass-border border-t-white/15',
          'shadow-glass-float',
          'will-change-transform',
          className
        )}
        {...props}
      >
        {imageSrc && (
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${imageSrc})` }}
          />
        )}
        {(title || subtitle) && (
          <div className="relative p-4">
            {title && <h3 className="font-semibold text-white drop-shadow-lg">{title}</h3>}
            {subtitle && <p className="text-sm text-white/70">{subtitle}</p>}
          </div>
        )}
        {children}
      </motion.div>
    );
  }
);
GlassCard.displayName = 'GlassCard';

// Chip Component
interface GlassChipProps extends Omit<HTMLMotionProps<'span'>, 'children'> {
  active?: boolean;
  children?: ReactNode;
}

export const GlassChip = React.forwardRef<HTMLSpanElement, GlassChipProps>(
  ({ className, active, children, ...props }, ref) => {
    return (
      <motion.span
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', damping: 20, stiffness: 400 }}
        className={cn(
          'inline-flex items-center px-4 py-1.5 rounded-full',
          'backdrop-blur-md border text-sm font-medium',
          'will-change-transform',
          active
            ? 'bg-white text-black border-white shadow-lg shadow-white/20'
            : 'bg-white/10 text-white border-white/10 hover:bg-white/20',
          className
        )}
        {...props}
      >
        {children}
      </motion.span>
    );
  }
);
GlassChip.displayName = 'GlassChip';

// Sheet/Modal Component
interface GlassSheetProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  isOpen?: boolean;
  onClose?: () => void;
  children?: ReactNode;
}

export const GlassSheet = React.forwardRef<HTMLDivElement, GlassSheetProps>(
  ({ className, isOpen, onClose, children, ...props }, ref) => {
    if (!isOpen) return null;

    return (
      <>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          onClick={onClose}
        />
        
        {/* Sheet Content */}
        <motion.div
          ref={ref}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ 
            type: 'spring', 
            damping: 25, 
            stiffness: 300,
            mass: 1
          }}
          className={cn(
            'fixed bottom-0 left-0 right-0',
            'bg-glass-elevated backdrop-blur-xl',
            'border-t border-white/20',
            'rounded-t-[32px]',
            'shadow-2xl',
            'z-50',
            'max-h-[90vh] overflow-y-auto',
            className
          )}
          {...props}
        >
          {children}
        </motion.div>
      </>
    );
  }
);
GlassSheet.displayName = 'GlassSheet';
