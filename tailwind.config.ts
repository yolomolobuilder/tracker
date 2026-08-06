import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        ambient: "var(--ambient-color)",
        glass: {
          surface: "rgba(20, 20, 20, 0.65)",
          elevated: "rgba(30, 30, 30, 0.85)",
          highlight: "rgba(255, 255, 255, 0.15)",
          border: "rgba(255, 255, 255, 0.08)",
          shadow: "rgba(0, 0, 0, 0.4)",
          // Light mode variants
          surfaceLight: "rgba(255, 255, 255, 0.65)",
          elevatedLight: "rgba(255, 255, 255, 0.85)",
          borderLight: "rgba(0, 0, 0, 0.08)",
        },
      },
      backdropBlur: {
        xs: "4px",
        sm: "12px",
        md: "24px",
        lg: "40px",
        xl: "64px",
      },
      backgroundImage: {
        'specular-top': 'linear-gradient(to bottom, rgba(255,255,255,0.15) 0%, transparent 40%)',
        'specular-inner': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
        'ambient-glow': 'radial-gradient(circle at 50% 0%, var(--ambient-color) 0%, transparent 70%)',
      },
      boxShadow: {
        'glass-float': '0 20px 40px -10px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.1)',
        'glass-inset': 'inset 0 2px 10px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'liquid-flow': 'liquidFlow 8s ease-in-out infinite',
      },
      keyframes: {
        liquidFlow: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(10px, -10px)' },
        }
      }
    },
  },
  plugins: [],
};

export default config;
