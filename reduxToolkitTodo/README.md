# Trace a todo through Redux Toolkit

This app starts with **Hello world** and supports adding and deleting tasks. Trace a single click from the form through a Redux action, into the store, and back to the rendered list.

## Run locally

From the repository root, run the following with Node.js and npm installed.

```powershell
cd reduxToolkitTodo
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` for a production build and `npm run lint` for the code checks.

## Follow an Add Todo action

| Step | What the code does |
| --- | --- |
| 1. Submit | [AddTodo.jsx](./src/components/AddTodo.jsx) trims the input, skips blank text, and dispatches `addTodo(text)`. |
| 2. Prepare | The [todo slice](./src/features/todo/todoSlice.js) generates an ID with `nanoid()` and attaches it to the action’s metadata. |
| 3. Update | The reducer appends `{ id, text }` to `state.todos`. Redux Toolkit uses Immer to apply the update. |
| 4. Render | [Todos.jsx](./src/components/Todos.jsx) subscribes to `state.todos` with `useSelector` and renders a row for each entry. |

[store.js](./src/app/store.js) registers the slice reducer directly. This explains the selector’s shape. The array is at `state.todos`. [main.jsx](./src/main.jsx) passes the store to React Redux’s `Provider`.

## Try it with duplicate text

Add **Review reducers** twice. Delete either copy. Only the selected row disappears because `removeTodo` receives its ID. Refresh the page to see the store return to its initial **Hello world** task. For the version that saves tasks across reloads, see the [Context todo project](../10todocontextLocal/README.md).
