import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Neutrals
        bg: '#05070B',
        'bg-elevated': '#0D1117',
        'surface-soft': '#141B24',
        'border-subtle': '#222B36',
        'border-strong': '#2F3A45',
        divider: '#1D2630',
        'text-primary': '#F5F7FA',
        'text-secondary': '#A7B3C4',
        'text-muted': '#6B7481',

        // Brand
        accent: '#21C1AE',
        'accent-strong': '#19A18E',
        'accent-soft': 'rgba(33, 193, 174, 0.16)',
        warm: '#F5A623',
        'warm-soft': 'rgba(245, 166, 35, 0.16)',

        // Semantic
        success: '#3DD68C',
        'success-soft': 'rgba(61, 214, 140, 0.16)',
        warning: '#F5A623',
        'warning-soft': 'rgba(245, 166, 35, 0.16)',
        danger: '#FF5C5C',
        'danger-soft': 'rgba(255, 92, 92, 0.16)',
        info: '#4CA3FF',
        'info-soft': 'rgba(76, 163, 255, 0.16)',
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Text', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Text', 'sans-serif'],
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '24px',
        '6': '32px',
        '7': '40px',
        '8': '48px',
        '9': '64px',
        '10': '80px',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'pill': '999px',
      },
      boxShadow: {
        'elevation-1': '0 8px 24px rgba(0,0,0,0.35)',
        'elevation-2': '0 16px 40px rgba(0,0,0,0.5)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
      },
    },
  },
  plugins: [],
}
export default config
