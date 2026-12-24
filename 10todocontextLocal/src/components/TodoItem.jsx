// Brings in React and useState to manage local edit mode and text inside each todo item
import { useState } from 'react'
// Brings in the custom useTodo hook to access shared Context functions
import { useTodo } from '../context';

// Defines TodoItem, receiving a single 'todo' object ({id, todo, completed}) as a prop from App.jsx
function TodoItem({ todo }) {
  // Tracks whether this specific todo is currently in edit mode (false = locked/read-only)
  const [isTodoEditable, setIsTodoEditable] = useState(false)
  // Stores the editable text of this todo (initialized with its current text: todo.todo)
  const [todoMsg, setTodoMsg] = useState(todo.todo)
  // Pulls update, delete, and toggle functions straight out of TodoContext
  const {updateTodo, deleteTodo, toggleComplete} = useTodo()

  // Saves the edited message back to global state/localStorage and exits edit mode
  const editTodo = () => {
    // Keeps existing id & completed status (...todo), replaces only the text (todo: todoMsg)
    if (!todoMsg.trim()) return
    setTodoMsg(todoMsg.trim())
    updateTodo(todo.id, {...todo, todo: todoMsg.trim()})
    // Locks the text input again after saving
    setIsTodoEditable(false)
  }
  // Wrapper function that calls Context's toggleComplete for this todo's id
  const toggleCompleted = () => {
    //console.log(todo.id);
    toggleComplete(todo.id)
  }

  // Returns the UI for one single todo row
  return (
      // Row container: switches background to light green if completed, light purple otherwise
      <div
          className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
              todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
          }`}
      >
          {/* Checkbox to mark the todo as done or not done */}
          <input
              type="checkbox"
              aria-label={`Mark ${todo.todo} complete`}
              disabled={isTodoEditable}
              className="cursor-pointer"
              // Synced directly with this todo's completed boolean
              checked={todo.completed}
              // Calls toggleCompleted whenever clicked
              onChange={toggleCompleted}
          />
          {/* Text input displaying the todo message (switches between read-only and editable) */}
          <input
              type="text"
              // Adds a visible border when editing, and a strikethrough line when completed
              className={`border outline-none w-full bg-transparent rounded-lg ${
                  isTodoEditable ? "border-black/10 px-2" : "border-transparent"
              } ${todo.completed ? "line-through" : ""}`}
              // Displays the local editable text
              value={todoMsg}
              // Updates local todoMsg as you type while in edit mode
              onChange={(e) => setTodoMsg(e.target.value)}
              // Prevents typing unless isTodoEditable is true
              readOnly={!isTodoEditable}
          />
          {/* Edit, Save Button */}
          <button
              className="inline-flex px-2 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
              onClick={() => {
                  // Does nothing if the todo is already marked completed
                  if (todo.completed) return;

                  // If already editing, save the changes; otherwise, turn edit mode ON
                  if (isTodoEditable) {
                      editTodo();
                  } else setIsTodoEditable((prev) => !prev);
              }}
              // Disables the Edit button visually & functionally when the todo is completed
              disabled={todo.completed || (isTodoEditable && !todoMsg.trim())}
          >
              {/* Shows a save/folder icon while editing, or a pencil icon when locked */}
              {isTodoEditable ? "Save" : "Edit"}
          </button>
          {/* Delete Todo Button */}
          <button
              className="inline-flex px-2 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
              // Removes this specific todo using its unique id
              onClick={() => deleteTodo(todo.id)}
          >
              Delete
          </button>
      </div>
  );
}

// Exports TodoItem so App.jsx can render it inside the .map() loop
export default TodoItem;