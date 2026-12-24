# Your first React component

*Create React App · JSX · Component composition*

The page combines a small `Chai` component, a heading, and a paragraph. Follow the three source files to see how React takes JSX written in separate files and displays it inside one HTML element.

## Run locally

With Node.js and npm installed, run these commands inside `01basicreact` after correcting the imports below.

```sh
npm install
npm start
```

Open the local address printed in the terminal. Use `npm run build` to create a production build.

## Before the first run

Two imports in this checkout need to match the files on disk. Use `import App from './App.js'` in [src/index.js](./src/index.js) and `import Chai from './Chai.jsx'` in [src/App.js](./src/App.js). The first import currently points to a missing `App.jsx`. The second differs in capitalization, which matters on case-sensitive systems.

## Follow the render

1. [src/index.js](./src/index.js) finds `#root` and asks React to render `<App />`.
2. [src/App.js](./src/App.js) groups three elements inside a fragment (`<>…</>`). The fragment lets them sit beside each other in the page.
3. [src/Chai.jsx](./src/Chai.jsx) returns the first visible line, **chai is ready**.

**Try it.** Replace the paragraph text in `App.js` with `{username}`. The variable already exists in the component. The braces let JSX display its value.

---

[← Build a tiny DOM renderer](../customReact/README.md) · [Render JSX with Vite →](../01vitereact/README.md)
