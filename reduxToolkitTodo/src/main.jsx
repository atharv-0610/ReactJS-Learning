// Brings in ReactDOM, which connects your React app to the browser's HTML page
import ReactDOM from 'react-dom/client'
// Brings in your main App component (which renders AddTodo and Todos)
import App from './App.jsx'
// Imports the global stylesheet (where Tailwind CSS or base styles live)
import './index.css'
// Brings in Redux's Provider wrapper so React components can access the Redux store
import { Provider } from 'react-redux'
// Brings in the central Redux store you configured in src/app/store.js
import {store} from './app/store'

// Finds the <div id="root"></div> in index.html and renders your app inside it
ReactDOM.createRoot(document.getElementById('root')).render(
  // Wraps App in <Provider> and passes 'store' so every component inside can read/update Redux state
  <Provider store={store}>
    {/* Renders the root App component */}
    <App />
  </Provider>,
)