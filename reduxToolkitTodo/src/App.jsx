// Imports the component stylesheet (centers the app via #root)
import './App.css'
// Brings in the AddTodo form component (dispatches new todos to the Redux store)
import AddTodo from './components/AddTodo'
// Brings in the Todos list component (reads and displays todos from the Redux store)
import Todos from './components/Todos'

// Defines the main App component
function App() {
  
  // Returns the UI (JSX)
  return (
    // React Fragment (<>...</>) groups elements without adding an extra <div> to the HTML
    <>
      {/* Main page heading */}
      <h1>Learn about redux toolkit</h1>
      {/* Renders the input form that adds todos to Redux */}
      <AddTodo />
      {/* Renders the list of todos from Redux */}
      <Todos />
    </>
  )
}

// Exports App so main.jsx can wrap it in Redux's <Provider> and render it
export default App