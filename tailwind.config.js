/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bpm-dark': '#0a0a0f',
        'bpm-dark-secondary': '#12121a',
        'bpm-card': '#1a1a24',
        'bpm-elevated': '#222230',
        'bpm-red': '#c41e3a',
        'bpm-red-hover': '#d42a47',
        'bpm-gold': '#d4af37',
        'bpm-gold-muted': 'rgba(212, 175, 55, 0.6)',
        'bpm-silver': '#c9c9c9',
        'bpm-chrome': '#e8e8e8',
        'bpm-text-primary': '#ffffff',
        'bpm-text-secondary': '#a0a0a8',
        'bpm-text-muted': '#6b6b75',
        'glass-bg': 'rgba(255, 255, 255, 0.03)',
        'glass-bg-hover': 'rgba(255, 255, 255, 0.06)',
        'glass-border': 'rgba(255, 255, 255, 0.08)',
        'glass-border-hover': 'rgba(255, 255, 255, 0.15)',
      },
      fontFamily: {
        'display': ['var(--font-bebas)', 'sans-serif'],
        'body': ['var(--font-outfit)', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shine': 'shine 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
      },
      keyframes: {
        shine: {
          '0%': { left: '-100%' },
          '100%': { left: '100%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
      backgroundImage: {
        'gradient-mesh': 'radial-gradient(ellipse at 20% 0%, rgba(196, 30, 58, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(212, 175, 55, 0.08) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, #1a1a24 0%, #0a0a0f 100%)',
        'gradient-card': 'linear-gradient(135deg, #1a1a24 0%, #12121a 100%)',
        'gradient-shine': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
      },
    },
  },
  plugins: [],
}
