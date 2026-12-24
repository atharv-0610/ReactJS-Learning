// 1. Brings in the tools needed to set up client-side routing (multi-page navigation without full page reloads)
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contact.jsx'
import User from './components/User/User.jsx'
// Imports both the Github component and its data-fetching loader function
import Github from './components/Github/Github.jsx'
import { githubInfoLoader } from './components/Github/githubInfoLoader.js'

// 2. Method 1 (commented out): defining routes as an array of plain JS objects
// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <Layout/>,
//     children: [
//       {
//         path: "",
//         element: <Home />
//       },
//       {
//         path: "about",
//         element: <About />
//       },
//       {
//         path: "contact",
//         element: <Contact />
//       }
//     ]
//   }
// ])

// 3. Method 2 (active): defining the exact same routes using cleaner JSX <Route> tags
const router = createBrowserRouter(
  createRoutesFromElements(
    // Parent route: <Layout /> wraps every page below (keeps Header & Footer visible everywhere)
    <Route path='/' element={<Layout />}>
      <Route index element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
      {/* 4. Dynamic route: ':userid' captures whatever value is in the URL (e.g., /user/hitesh) */}
      <Route path='user/:userid' element={<User />} />
      {/* 5. Route with a loader: runs githubInfoLoader() to fetch data BEFORE/AS the user visits /github */}
      <Route 
        loader={githubInfoLoader}
        path='github' 
        element={<Github />}
        errorElement={<p role="alert" className="p-4 text-center">Unable to load the GitHub profile. Please try again later.</p>}
      />
    </Route>
  )
)

export default function App() {
  return <RouterProvider router={router} />
}
