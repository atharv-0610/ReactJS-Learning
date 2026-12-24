# A todo list that survives a refresh

Add, edit, complete, and delete tasks. React Context shares the actions between the form and the list. Browser storage keeps the tasks, their order, and their completion status across page reloads.

## Run locally

From the repository root, run the following with Node.js and npm installed.

```powershell
cd 10todocontextLocal
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` for a production build and `npm run lint` for the code checks.

## Follow a task through the app

| Action | What happens |
| --- | --- |
| Add | [TodoForm.jsx](./src/components/TodoForm.jsx) trims the input, skips blank entries, and calls `addTodo`. The new task appears at the top. |
| Edit and save | [TodoItem.jsx](./src/components/TodoItem.jsx) keeps a local draft until **Save** updates the matching task by ID. |
| Complete | The checkbox updates the shared task. Completed tasks appear crossed out and their Edit button is disabled. |
| Delete | The row passes its ID to `deleteTodo`, removing that specific task even when two tasks share the same text. |

## Check persistence

[App.jsx](./src/App.jsx) reads the `todos` key when it initializes state. After a change, it writes the updated array back as JSON. The [context](./src/context/TodoContext.js) makes the list and its actions available to both child components.

**Try it.** Add **Read about Context**, edit it to **Practice useContext**, save, and check it off. Refresh the same local address. The edited text and checkmark should still be there. Open DevTools → Application → Local Storage to inspect the saved object.
