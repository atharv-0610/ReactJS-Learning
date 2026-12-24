// 1. Brings in React and ReactDOM (the bridge that puts your React UI onto the webpage)
import React from 'react'
import ReactDOM from 'react-dom/client'

// 2. Brings in your main 'App' component and global CSS (including your Tailwind directives)
import App from './App.jsx'
import './index.css'

// 3. Finds the empty <div id="root"></div> in index.html and tells React to take control of it
ReactDOM.createRoot(document.getElementById('root')).render(
  // 4. StrictMode is a dev-only safety check that warns you about common bugs while coding
  // (It is automatically removed when you build the final site for users)
  <React.StrictMode>
    {/* Draws your entire Theme Switcher <App /> (wrapped in ThemeProvider) inside #root */}
    <App />
  </React.StrictMode>,
)