/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1A1A2E',
          dark: '#0F0F1D',
          light: '#252542',
        },
        accent: {
          DEFAULT: '#E94560',
          hover: '#D0344E',
          light: '#FF6B81',
        },
        mint: {
          DEFAULT: '#00B894',
          dark: '#009477',
          light: '#55E6C1',
        },
        amber: {
          DEFAULT: '#FDCB6E',
          dark: '#E1B12C',
        },
        cardBg: '#FFFFFF',
        pageBg: '#F7F8FC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
        'cta': '50px',
      },
      boxShadow: {
        'zonin': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'zonin-lg': '0 10px 30px rgba(0, 0, 0, 0.12)',
        'glow-accent': '0 0 20px rgba(233, 69, 96, 0.4)',
        'glow-mint': '0 0 20px rgba(0, 184, 148, 0.4)',
      },
      animation: {
        'pulse-subtle': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-spring': 'bounceSpring 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        'float': 'float 3s ease-in-out infinite',
        'ripple': 'ripple 1s linear infinite',
      },
      keyframes: {
        bounceSpring: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '60%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
