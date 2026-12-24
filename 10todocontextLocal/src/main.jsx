// Brings in React so this file can use JSX syntax
import React from 'react'
// Brings in ReactDOM, which connects your React app to the browser's HTML page
import ReactDOM from 'react-dom/client'
// Brings in your main App component (which contains TodoProvider, TodoForm, and TodoItem)
import App from './App.jsx'
// Imports the global stylesheet (where Tailwind CSS directives live)
import './index.css'

// Finds the <div id="root"></div> element in index.html and renders your React app inside it
ReactDOM.createRoot(document.getElementById('root')).render(
  // Enables extra development-only checks to catch potential bugs early (stripped in production)
  <React.StrictMode>
    {/* Renders the root App component */}
    <App />
  </React.StrictMode>,
)