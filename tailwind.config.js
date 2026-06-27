/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        bg:        '#0A0A0F',
        surface:   '#13131A',
        border:    '#1E1E2E',
        primary:   '#FF2D55',
        secondary: '#0AFF9D',
        brand:     '#863bff',
        'brand-2': '#A66BFF',
        warning:   '#FFB800',
        muted:     '#6B7280',
        text:      '#F0F0F0',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
        body:    ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
