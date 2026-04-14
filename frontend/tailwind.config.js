/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#e8eaf6', 100: '#c5cae9', 200: '#9fa8da',
          300: '#7986cb', 400: '#5c6bc0', 500: '#3949ab',
          600: '#303f9f', 700: '#283593', 800: '#1a237e', 900: '#0d1b5e',
          950: '#060d3a',
        },
        cyan: {
          400: '#22d3ee', 500: '#06b6d4', 600: '#0891b2',
        },
        violet: {
          400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'hero-gradient':  'linear-gradient(135deg, #060d3a 0%, #0d1b5e 40%, #1a237e 100%)',
        'card-gradient':  'linear-gradient(145deg, #0f1a4a 0%, #0d1540 100%)',
        'cyan-gradient':  'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
        'glow-gradient':  'linear-gradient(135deg, #22d3ee 0%, #8b5cf6 100%)',
        'dark-gradient':  'linear-gradient(180deg, #060d3a 0%, #0a1245 100%)',
      },
      boxShadow: {
        'cyan-sm':   '0 2px 12px rgba(6,182,212,0.25)',
        'cyan-md':   '0 4px 24px rgba(6,182,212,0.35)',
        'cyan-lg':   '0 8px 40px rgba(6,182,212,0.45)',
        'violet-sm': '0 2px 12px rgba(139,92,246,0.25)',
        'glow':      '0 0 30px rgba(34,211,238,0.15), 0 0 60px rgba(139,92,246,0.10)',
        'card':      '0 2px 20px rgba(0,0,0,0.4)',
        'card-hover':'0 8px 40px rgba(6,182,212,0.2)',
      },
      animation: {
        'fade-in':    'fadeIn 0.4s ease-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'float':      'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer':    'shimmer 1.5s infinite',
        'scan':       'scan 3s linear infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp:   { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        float:     { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-12px)' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 20px rgba(34,211,238,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(34,211,238,0.6)' } },
        shimmer:   { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        scan:      { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100vh)' } },
      },
    },
  },
  plugins: [],
}
