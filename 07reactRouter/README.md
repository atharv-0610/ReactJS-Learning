# React Router • One layout, five routes

Follow the address bar as you navigate this app. The header and footer stay visible while React Router replaces the content between them. Two routes go further. One reads a name from the URL, and another loads data before showing the page.

## Run locally

From the repository root, run the following with Node.js and npm installed.

```powershell
cd 07reactRouter
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` for a production build and `npm run lint` for the code checks.

## Explore the routes

| Address | What to look for |
| --- | --- |
| `/` | The Home component appears in the layout’s outlet as the index route. |
| `/about` | The active navigation link changes along with the page content. |
| `/contact` | The sample contact form renders inside the same layout. |
| `/user/atharv` | The page displays **User: atharv**. Replace the last segment with another name and reload. |
| `/github` | The route requests the public profile for `atharv-0610` and displays the follower count and avatar. A failed request shows an inline message. |

## Follow a navigation

Start with the route definitions in [App.jsx](./src/App.jsx). Each child route supplies an element for the `<Outlet />` in [Layout.jsx](./src/Layout.jsx). The [User component](./src/components/User/User.jsx) reads `userid` using `useParams()`. The [GitHub loader](./src/components/Github/githubInfoLoader.js) fetches the profile and the [GitHub component](./src/components/Github/Github.jsx) reads it with `useLoaderData()`.

**Try it.** Visit About, then Contact, then use the browser’s Back button. Watch the URL, page content, and active navigation link return to About together.
