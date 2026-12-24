# Render JSX with Vite

*Vite · JSX expressions · React elements*

This starter renders the same Chai example as the Create React App lesson. Its entry file also contains three small rendering experiments you can try one at a time.

## Run locally

With Node.js and npm installed, run these commands inside `01vitereact`.

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. Use `npm run build` to create a production build and `npm run preview` to serve it locally.

## Trace the entry point

[index.html](./index.html) loads [src/main.jsx](./src/main.jsx). The active `render(<App />)` call displays [App.jsx](./src/App.jsx), which places [Chai](./src/chai.jsx) above the heading and paragraph.

## Try a different render argument

Change only the argument passed to `render` in `main.jsx`, save, and watch the page.

| Argument | What appears | What it demonstrates |
| --- | --- | --- |
| `<App />` | The Chai component, heading, and paragraph | Composing a page from components |
| `<MyApp />` | **Custom App \| chai** | Rendering a component defined in the entry file |
| `anotherElement` | A **Visit google** link | Storing JSX in a variable |

The file also defines `reactElement` with `React.createElement`. Read its arguments in order to identify the tag, attributes, and children. Its last child is itself a link, so rendering this particular example creates nested anchors.

---

[← Your first React component](../01basicreact/README.md) · [One counter, four updates →](../02counter/README.md)
