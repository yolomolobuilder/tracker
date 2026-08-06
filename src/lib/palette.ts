import { extract } from 'node-vibrant';

export interface ColorPalette {
  dominant: string;
  vibrant: string;
  muted: string;
  lightVibrant: string;
  darkVibrant: string;
  lightMuted: string;
  darkMuted: string;
}

/**
 * Server-side color extraction from image URLs
 * Uses node-vibrant to generate iOS 26 ambient tint colors
 */
export async function extractPalette(imageUrl: string): Promise<ColorPalette | null> {
  try {
    const vibrant = await extract(imageUrl);
    
    const swatches = vibrant.swatches;
    
    if (!swatches || !swatches.Vibrant) {
      return null;
    }

    return {
      dominant: swatches.Vibrant?.hex || '#3b82f6',
      vibrant: swatches.Vibrant?.hex || '#3b82f6',
      muted: swatches.Muted?.hex || '#64748b',
      lightVibrant: swatches.LightVibrant?.hex || '#60a5fa',
      darkVibrant: swatches.DarkVibrant?.hex || '#1d4ed8',
      lightMuted: swatches.LightMuted?.hex || '#94a3b8',
      darkMuted: swatches.DarkMuted?.hex || '#475569',
    };
  } catch (error) {
    console.error('Failed to extract palette:', error);
    return null;
  }
}

/**
 * Get the optimal ambient color for background tinting
 * Returns a color that works well for the ambient-glow effect
 */
export function getAmbientColor(palette: ColorPalette | null): string {
  if (!palette) {
    return '#3b82f6'; // Default blue
  }
  
  // Prefer dark vibrant or dominant for rich ambient glow
  return palette.darkVibrant || palette.dominant;
}
