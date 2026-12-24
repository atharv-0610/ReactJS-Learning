# Build a tiny DOM renderer

*Plain JavaScript · DOM elements · HTML attributes*

How does an object become something you can click? This example starts with three fields in JavaScript and ends with a working link that opens Google in a new tab.

## Run locally

From this folder in PowerShell, open the page directly in your default browser.

```powershell
Start-Process .\index.html
```

## Follow one element

| Field in the object | Value in the example | What the renderer does |
| --- | --- | --- |
| `type` | `'a'` | Creates an anchor with `document.createElement` |
| `props` | `href` and `target` | Copies each attribute onto the anchor |
| `children` | `'Click me to visit google'` | Sets the anchor’s content |

[customreact.js](./customreact.js) defines the object and the renderer. [index.html](./index.html) provides the empty `#root` container. The final `appendChild` call makes the link appear.

**Try it.** Change the object’s `type` to `'h1'`, set `props` to `{}`, and change `children` to your name. Refresh to see the same renderer produce a heading. The example assigns `children` through `innerHTML`, so keep the exercise to trusted, hardcoded content.

---

[Your first React component →](../01basicreact/README.md)
