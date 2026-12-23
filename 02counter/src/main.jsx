// 1. Brings in React and ReactDOM (the bridge that puts your React code onto the webpage)
import React from 'react'
import ReactDOM from 'react-dom/client'

// 2. Brings in your main 'App' component and global CSS styles
import App from './App.jsx'
import './index.css'

// 3. Finds the empty <div id="root"></div> in index.html and tells React to take control of it
ReactDOM.createRoot(document.getElementById('root')).render(
  // 4. StrictMode is a dev-only safety check that warns you about common mistakes and bugs
  // (It does NOT affect the final production site users see)
  <React.StrictMode>
    {/* Draws your entire <App /> component inside #root */}
    <App />
  </React.StrictMode>,
)