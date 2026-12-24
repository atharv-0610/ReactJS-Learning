// Brings in React and useState to track what the user types in the input box
import {useState} from 'react'
// Brings in useDispatch from react-redux so this component can send actions to the Redux store
import {useDispatch} from 'react-redux'
// Brings in the addTodo action creator exported from todoSlice.js
import {addTodo} from '../features/todo/todoSlice' 

// Defines the AddTodo component
function AddTodo() {

    // Local state holding the text currently typed in the input (starts as an empty string)
    const [input, setInput] = useState('')
    // Gets the dispatch function to trigger reducers inside the Redux store
    const dispatch = useDispatch()

    // Runs when the form is submitted (clicking "Add Todo" or pressing Enter)
    const addTodoHandler = (e) => {
        // Stops the browser from reloading the page when the form submits
        e.preventDefault()
        // Sends the 'addTodo' action along with 'input' (becomes action.payload in todoSlice.js)
        const text = input.trim()
        if (!text) return
        dispatch(addTodo(text))
        // Clears the input box after adding the todo
        setInput('')
    }

  // Returns the form UI (JSX)
  return (
    // Form container with horizontal spacing between input and button and top margin
    <form onSubmit={addTodoHandler} className="space-x-3 mt-12">
      {/* Controlled text input styled with Tailwind */}
      <input
        type="text"
        className="bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        placeholder="Enter a Todo..."
        // Keeps the input's displayed text synced with the 'input' state
        value={input}
        // Updates the 'input' state on every keystroke
        onChange={(e) => setInput(e.target.value)}
      />
      {/* Submit button that triggers the form's onSubmit={addTodoHandler} */}
      <button
        type="submit"
        className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg"
      >
        Add Todo
      </button>
    </form>
  )
}

// Exports AddTodo so App.jsx can render it
export default AddTodo