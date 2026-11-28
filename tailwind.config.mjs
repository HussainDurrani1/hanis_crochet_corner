/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F5',
        'dusty-pink': '#E989A8',
        lavender: '#E9DDF5',
        rose: '#C94F75',
        'rose-dark': '#B23E63',
        plum: '#392432',
        'plum-muted': '#6E5365',
        whatsapp: '#1E9E52',
        'whatsapp-dark': '#178242',
      },
      fontFamily: {
        display: ['"Caveat"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(57, 36, 50, 0.08)',
        card: '0 4px 20px -4px rgba(201, 79, 117, 0.10)',
      },
    },
  },
  plugins: [],
};
