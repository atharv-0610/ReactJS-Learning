# One counter, four updates

*React state · Functional updaters · Event handlers*

The counter starts at **15**. Click **Add value** once and it jumps to **19**. That four-point jump is the lesson. Each queued updater receives the result of the one before it.

## Run locally

With Node.js and npm installed, run these commands inside `02counter`.

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. Use `npm run build` to create a production build and `npm run preview` to serve it locally.

## Predict the next value

| Action | Calculation | Displayed value |
| --- | --- | --- |
| Open the app | Initial state | 15 |
| Click **Add value** once | Four successive increments | 19 |
| Click **remove value** once | One subtraction | 18 |

[src/App.jsx](./src/App.jsx) owns the counter. Its heading, two button labels, and footer all read the same state value, so one click updates all four places.

## Try the batching experiment

In `addValue`, temporarily replace all four updater calls with `setCounter(counter + 1)`. From a fresh start, one click now produces **16**. Each call reads the same value from that render and asks React to store `16`. Restore the callbacks and each increment uses the pending value again.

---

[← Render JSX with Vite](../01vitereact/README.md) · [Build reusable profile cards →](../03tailwindprops/README.md)
