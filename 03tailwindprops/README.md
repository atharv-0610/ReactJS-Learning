# Build reusable profile cards

*React props · Default parameters · Tailwind CSS*

Two profile cards share a photo, gradient, layout, and button style. The parent supplies the differences through props, so both cards use a single component.

## Run locally

With Node.js and npm installed, run these commands inside `03tailwindprops`.

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. Use `npm run build` to create a production build and `npm run preview` to serve it locally.

## Compare the two cards

| JSX in the parent | Displayed name | Button label |
| --- | --- | --- |
| `<Card username="chaiaurcode" btnText="click me" />` | chaiaurcode | click me |
| `<Card username="hitesh" />` | hitesh | visit me |

[src/App.jsx](./src/App.jsx) chooses the values. [src/components/card.jsx](./src/components/card.jsx) reads `username` and gives `btnText` its default. The buttons demonstrate labels and styling only.

## Read the layout in layers

The card uses a relatively positioned 300 × 400 pixel container. The external Unsplash photo fills it with `object-cover`. An absolute gradient darkens the bottom, where the name and button sit. Loading the photo requires network access.

**Try it.** Add a third `<Card username="Atharv" />` in the parent. Check its default button label, then pass your own `btnText`.

---

[← One counter, four updates](../02counter/README.md) · [Change the background with a click →](../04bgChanger/README.md)
