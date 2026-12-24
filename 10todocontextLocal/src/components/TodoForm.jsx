// Brings in React and the useState hook to track what the user types
import { useState } from 'react'
// Brings in the custom useTodo hook to access the shared Context
import { useTodo } from '../context';

// Defines the TodoForm component
function TodoForm() {
    // Local state holding the text currently typed in the input box (starts empty)
    const [todo, setTodo] = useState("")
    // Pulls only the 'addTodo' function out of TodoContext
    const {addTodo} = useTodo()

    // Runs when the form is submitted (clicking "Add" or pressing Enter)
    const add = (e) => {
      // Stops the browser from refreshing the page on form submit
      e.preventDefault()

      // Guard clause: does nothing if the input is empty
      if (!todo.trim()) return

      // Calls addTodo from App.jsx with the text and default completed status (false)
      // (App.jsx automatically attaches the unique id: Date.now())
      addTodo({ todo: todo.trim(), completed: false})
      // Clears the input box right after adding the todo
      setTodo("")
    }

  // Returns the form UI (JSX)
  return (
      // Flex container placing the input box and button side by side
      <form onSubmit={add}  className="flex">
          {/* Controlled text input */}
          <input
              type="text"
              placeholder="Write Todo..."
              className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
              // Links the input's displayed text to the 'todo' state
              value={todo}
              // Updates the 'todo' state on every keystroke
              onChange={(e) => setTodo(e.target.value)}
          />
          {/* Submit button triggering the form's onSubmit={add} handler */}
          <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
              Add
          </button>
      </form>
  );
}

// Exports TodoForm so App.jsx can render it
export default TodoForm;