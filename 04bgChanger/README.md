# Change the background with a click

*React state · Click handlers · Dynamic styles*

A full-screen canvas opens in olive. The Red, Green, and Blue buttons near the bottom each change the background while keeping the palette in place.

## Run locally

With Node.js and npm installed, run these commands inside `04bgChanger`.

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. Use `npm run build` to create a production build and `npm run preview` to serve it locally.

## Follow a click

The blue button in [src/App.jsx](./src/App.jsx) passes `() => setColor("blue")` to `onClick`. When you click, React stores the new value and renders the wrapper again. Its `style={{ backgroundColor: color }}` then applies blue to the canvas.

| Part of the interface | What controls it |
| --- | --- |
| Initial background | `useState("olive")` |
| Background after a click | The current `color` state |
| Button position, spacing, and shape | Tailwind classes on the palette and buttons |

**Try it.** Add an **Olive** button that calls `setColor("olive")`. Click Blue and then Olive to return to the starting color without refreshing.

---

[← Build reusable profile cards](../03tailwindprops/README.md) · [Generate and copy a sample password →](../05passwordGenerator/README.md)
