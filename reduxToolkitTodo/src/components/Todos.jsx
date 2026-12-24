// Brings in useSelector (to read from the Redux store) and useDispatch (to send actions to it)
import { useSelector, useDispatch } from 'react-redux'
// Brings in the removeTodo action creator from todoSlice.js
import {removeTodo} from '../features/todo/todoSlice'

// Defines the Todos component
function Todos() {
    // Subscribes to the Redux store and pulls out the 'todos' array from state
    const todos = useSelector(state => state.todos)
    // Gets the dispatch function so the delete button can trigger removeTodo
    const dispatch = useDispatch()

  // Returns the UI (JSX)
  return (
    // React Fragment (<>...</>) groups the heading and list without an extra wrapper div
    <>
    {/* Simple section label above the list */}
    <div>Todos</div>
    {/* Unordered list with default bullet points removed */}
    <ul className="list-none">
        {/* Loops through every todo object in the Redux 'todos' array */}
        {todos.map((todo) => (
          // One row per todo: dark background, spaced with text on the left and delete button on the right
          <li
            className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
            // Unique key so React can efficiently track which item is added or removed
            key={todo.id}
          >
            {/* Displays the text of this todo */}
            <div className='text-white'>{todo.text}</div>
            {/* Delete button that dispatches removeTodo with this todo's id when clicked */}
            <button
              aria-label={`Delete ${todo.text}`}
              onClick={() => dispatch(removeTodo(todo.id))}
              className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md"
            >
              {/* Trash-can SVG icon inside the button */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                {/* SVG path lines drawing the trash can */}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

// Exports Todos so App.jsx can render it
export default Todos