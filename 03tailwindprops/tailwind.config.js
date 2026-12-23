/** @type {import('tailwindcss').Config} */
export default {
  // 1. Tells Tailwind WHERE to look for class names (like 'bg-zinc-900' or 'text-white')
  // It scans index.html and every .js, .ts, .jsx, or .tsx file inside the 'src' folder
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  // 2. Customize Tailwind's default design system here (like adding custom colors or fonts)
  theme: {
    extend: {}, // 'extend' lets you add your own styles without wiping out Tailwind's built-in ones
  },

  // 3. Add extra official or community Tailwind plugins here if you ever need them
  plugins: [],
}