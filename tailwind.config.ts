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
        navy: {
          DEFAULT: '#0F2942',
          deep: '#0A1E33',
          soft: '#1A3553',
        },
        terracotta: {
          DEFAULT: '#D97757',
          deep: '#B85F42',
          soft: '#E89A82',
        },
        pearl: {
          DEFAULT: '#F4EFE6',
          warm: '#EFE7D8',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Times New Roman', 'serif'],
        sans: ['var(--font-sans)', '-apple-system', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'SF Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
