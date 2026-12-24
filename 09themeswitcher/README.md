# Switch a product card between light and dark themes

A single checkbox changes the page background, card, and text colors. The switch reads React Context while the card uses Tailwind’s dark-mode classes. Both respond to the same theme choice.

## Run locally

From the repository root, run the following with Node.js and npm installed.

```powershell
cd 09themeswitcher
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` for a production build and `npm run lint` for the code checks.

## Trace one click

1. [ThemeBtn.jsx](./src/components/ThemeBtn.jsx) reads the checkbox’s checked value and calls `darkTheme()` or `lightTheme()` through the [theme context](./src/context/theme.js).
2. [App.jsx](./src/App.jsx) updates `themeMode`. An effect applies the active theme class to the document’s `<html>` element.
3. [tailwind.config.js](./tailwind.config.js) selects class-based dark mode. On the [product card](./src/components/Card.jsx), `bg-white dark:bg-gray-800` gives the same element a different background when the root has the `dark` class.

## See it in the browser

Open the Elements panel and select `<html>`. Click **Toggle Theme** twice and watch its class move from `light` to `dark` and back. The checkbox follows `themeMode` too. Refreshing the page starts a new session in light mode.

**Try it.** Change the card’s dark background utility to `dark:bg-slate-900`. Switch themes and check that only its dark appearance changes.
