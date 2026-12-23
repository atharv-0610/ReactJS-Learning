export default {
  // 1. Plugins that process your CSS automatically behind the scenes when Vite builds/runs your app
  plugins: {
    // Converts Tailwind utility classes (like 'bg-zinc-900') into real, standard CSS
    tailwindcss: {},

    // Automatically adds browser prefixes (like -webkit-, -moz-) so your CSS works cleanly in older browsers too
    autoprefixer: {},
  },
}