/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#040508',
        'obsidian-card': 'rgba(10, 14, 22, 0.72)',
        'obsidian-border': 'rgba(0, 240, 255, 0.15)',
        cyan: {
          glow: '#00F0FF',
          muted: '#00B8C8',
          dark: '#004750',
        },
        crimson: {
          tactical: '#FF003C',
          glow: '#FF2A55',
          muted: '#80001E',
        },
        emerald: {
          tactical: '#00FF88',
          glow: '#33FFA0',
        },
        matrix: '#00FF66',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 25px -5px rgba(0, 240, 255, 0.5), 0 0 10px -2px rgba(0, 240, 255, 0.3)',
        'neon-crimson': '0 0 25px -5px rgba(255, 0, 60, 0.5), 0 0 10px -2px rgba(255, 0, 60, 0.3)',
        'neon-emerald': '0 0 25px -5px rgba(0, 255, 136, 0.5), 0 0 10px -2px rgba(0, 255, 136, 0.3)',
        'glass-edge': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.08), 0 10px 30px -10px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glitch': 'glitch 1s linear infinite',
        'scanline': 'scanline 8s linear infinite',
        'radar': 'radar 4s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        radar: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      }
    },
  },
  plugins: [],
}
