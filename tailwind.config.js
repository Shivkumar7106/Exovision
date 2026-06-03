/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          dark: '#030712',      // Deep space black
          darker: '#02040a',    // Ultimate backdrop
          card: '#0b1120',      // Deep glass base
          border: '#1f2937',    // Muted tech lines
        },
        cyber: {
          cyan: '#06b6d4',      // Primary cyan glow
          cyanLight: '#22d3ee', // Lighter cyan highlight
          purple: '#a855f7',    // AI classification / raw data accent
          purpleLight: '#c084fc',
          blue: '#3b82f6',      // Telemetry signal accent
          green: '#10b981',     // Success / Active system status
          red: '#ef4444',       // Anomaly alert / transit state
          orange: '#f97316',    // Transient warning
        }
      },
      fontFamily: {
        mono: ['Courier New', 'Courier', 'monospace', 'Share Tech Mono'],
      },
      boxShadow: {
        'glow-cyan': '0 0 15px -3px rgba(6, 182, 212, 0.4), 0 0 6px -2px rgba(6, 182, 212, 0.2)',
        'glow-purple': '0 0 15px -3px rgba(168, 85, 247, 0.4), 0 0 6px -2px rgba(168, 85, 247, 0.2)',
        'glow-green': '0 0 15px -3px rgba(16, 185, 129, 0.4), 0 0 6px -2px rgba(16, 185, 129, 0.2)',
        'glow-red': '0 0 15px -3px rgba(239, 68, 68, 0.4), 0 0 6px -2px rgba(239, 68, 68, 0.2)',
      },
      animation: {
        'scanline': 'scanline 6s linear infinite',
        'grid-scroll': 'grid-scroll 20s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'orbit-clockwise': 'orbit-cw 20s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        },
        'grid-scroll': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(40px)' }
        },
        'orbit-cw': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' }
        }
      }
    },
  },
  plugins: [],
}

