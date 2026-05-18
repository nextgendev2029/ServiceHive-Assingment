import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Notion/Linear style custom color tokens
        premium: {
          light: {
            bg: '#FBFBFA',       // Warm Notion off-white
            card: '#FFFFFF',
            text: '#1A1A1A',     // Deep charcoal
            muted: '#6A6A68',    // Slate secondary
            border: '#E5E5E3',   // Soft warm grey border
          },
          dark: {
            bg: '#0C0C0C',       // Pure deep graphite
            card: '#161615',     // Matte charcoal
            text: '#EEEEEC',     // Bright off-white
            muted: '#8E8E8C',    // Cool silver-grey secondary
            border: '#2C2C2A',   // Slate matte dark border
          }
        },
        // Semantic Slate base overrides
        success: {
          DEFAULT: '#10B981', // Emerald
          dark: '#059669',
        },
        warning: {
          DEFAULT: '#F59E0B', // Amber
          dark: '#D97706',
        },
        danger: {
          DEFAULT: '#EF4444', // Red
          dark: '#DC2626',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        'premium-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'premium-md': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
} satisfies Config;
