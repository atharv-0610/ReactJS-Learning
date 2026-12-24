# Share a user between React components

Type a username in Login and watch the separate Profile component. Typing updates the input immediately. Clicking **Submit** publishes the username to Profile. That distinction is the point of this Context exercise.

## Run locally

From the repository root, run the following with Node.js and npm installed.

```powershell
cd 08miniContext
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` for a production build and `npm run lint` for the code checks.

## Where each value lives

| Component | State it owns or reads | When it changes |
| --- | --- | --- |
| [Login](./src/components/Login.jsx) | Local `username` and `password` | Each keystroke updates the corresponding input. |
| [UserContextProvider](./src/context/UserContextProvider.jsx) | Shared `user`, initially `null` | Submit calls `setUser({ username, password })`. |
| [Profile](./src/components/Profile.jsx) | The current `user` from context | It renders **please login** initially and **Welcome** followed by the submitted name afterward. |

[App.jsx](./src/App.jsx) places Login and Profile inside the same provider. The two components can therefore update and read the same user through `useContext`.

## Try the state change

1. Enter `Atharv` and a sample password, then click **Submit**. Use dummy values because the password field displays plain text and the exercise keeps its values in React memory.
2. Change the username to `Sam`. Profile still shows **Welcome Atharv** until you submit again.
3. Refresh. The provider starts with `user = null` again, and Profile shows **please login**.
