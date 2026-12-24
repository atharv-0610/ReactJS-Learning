# Generate and copy a sample password

*React hooks · Form controls · Clipboard API*

Move a length slider or change the character options to generate a new sample string. The initial length setting is 8, the slider covers 6–100, and letters are included by default.

## Run locally

With Node.js and npm installed, run these commands inside `05passwordGenerator`.

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. Use `npm run build` to create a production build and `npm run preview` to serve it locally.

## What happens when you move the slider?

| Hook in [src/App.jsx](./src/App.jsx) | Its job here |
| --- | --- |
| `useState` | Stores the length, both options, and the generated string |
| `useCallback` | Keeps the generator function stable until its settings change |
| `useEffect` | Runs the generator on mount and when the settings change |
| `useRef` | Gives the Copy button access to the output field so it can select the text |

**Try it.** Enable **Numbers** and **Characters**. Both options expand the pool of available characters. A particular sample can still contain only letters. Click **copy**, then paste into a scratch text field to check it.

## Implementation limits

This is a hooks exercise. It uses `Math.random()`, so use the output only as sample text. The current index expression adds one before rounding down. It skips the first character and can select the position just past the end of the string, producing a shorter result. As an exercise, change the index to `Math.floor(Math.random() * str.length)` and compare output lengths.

---

[← Change the background with a click](../04bgChanger/README.md) · [Convert currencies as you type →](../06currencyConvertor/README.md)
