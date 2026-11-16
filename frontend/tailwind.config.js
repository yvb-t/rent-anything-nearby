/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#060612',
          card: '#0F1029',
          input: '#161833',
          accent: '#6C5CE7',
          neon: '#00E5A0',
          verify: '#00E5A0',
          gold: '#FBBF24',
          danger: '#FF6B6B',
          purple: '#8B5CF6',
          aurora: '#00D4AA',
          rose: '#F43F5E',
          sky: '#38BDF8',
        }
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s infinite alternate',
        'fade-in': 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-up': 'scaleUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'float': 'floatY 6s ease-in-out infinite',
        'float-slow': 'floatY 8s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'morph': 'morph 8s ease-in-out infinite',
        'aurora-shift': 'auroraShift 10s ease-in-out infinite alternate',
        'spin-slow': 'spin 20s linear infinite',
        'border-flow': 'borderFlow 4s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%': { boxShadow: '0 0 8px rgba(0, 229, 160, 0.15), inset 0 0 8px rgba(0, 229, 160, 0.05)' },
          '100%': { boxShadow: '0 0 28px rgba(0, 229, 160, 0.4), inset 0 0 16px rgba(0, 229, 160, 0.1)' }
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleUp: {
          '0%': { transform: 'scale(0.92)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        morph: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
        },
        auroraShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        borderFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backgroundImage: {
        'aurora-mesh': 'radial-gradient(ellipse at 20% 50%, rgba(108, 92, 231, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(0, 229, 160, 0.1) 0%, transparent 50%), radial-gradient(ellipse at 40% 80%, rgba(56, 189, 248, 0.08) 0%, transparent 50%)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 60%)',
      },
    },
  },
  plugins: [],
}
