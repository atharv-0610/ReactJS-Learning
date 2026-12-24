// Brings in useState (to store todos) and useEffect (to sync with localStorage)
import { useState, useEffect } from 'react'
// Brings in TodoProvider from your context folder (index.js)
import {TodoProvider} from './context'
// Imports the component stylesheet
import './App.css'
// Brings in the form component for adding new todos
import TodoForm from './components/TodoForm'
// Brings in the item component for displaying each individual todo
import TodoItem from './components/TodoItem'

function readSavedTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem('todos'))
    return Array.isArray(saved)
      ? saved.filter(item => item && (typeof item.id === 'number' || typeof item.id === 'string') && typeof item.todo === 'string')
      : []
  } catch {
    return []
  }
}

function App() {
  // Read saved tasks before the first render so a refresh keeps the previous list.
  const [todos, setTodos] = useState(readSavedTodos)

  const addTodo = (todo) => {
    const id = Date.now()
    setTodos(prev => {
      const ids = new Set(prev.map(item => item.id))
      let nextId = id
      while (ids.has(nextId)) nextId++
      return [{ ...todo, id: nextId }, ...prev]
    })
  }

  // Updates an existing todo matching the given 'id'
  const updateTodo = (id, todo) => {
    // Loops through todos: replaces the matching one, leaves all others untouched
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo )))

    
  }

  // Deletes the todo whose 'id' matches the one passed in
  const deleteTodo = (id) => {
    // Keeps every todo EXCEPT the one with the matching id
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  // Flips the 'completed' true/false status for the matching todo
  const toggleComplete = (id) => {
    //console.log(id);
    // Loops through todos: for the matching id, copies all properties and toggles 'completed'
    setTodos((prev) => 
    prev.map((prevTodo) => 
      prevTodo.id === id ? { ...prevTodo, 
        completed: !prevTodo.completed } : prevTodo))
  }

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos))
    } catch {
      // The list still works in memory if browser storage is unavailable.
    }
  }, [todos])

  // Returns the app UI wrapped in TodoProvider
  return (
    // Shares the todos array and all 4 helper functions with every child component inside
    <TodoProvider value={{todos, addTodo, updateTodo, deleteTodo, toggleComplete}}>
      {/* Full-screen dark navy background with top/bottom padding */}
      <div className="bg-[#172842] min-h-screen py-8">
                {/* Centered container (max width 2xl) holding the heading, form, and todo list */}
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    {/* Main page title */}
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    {/* Wrapper for the add-todo input form */}
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm />
                    </div>
                    {/* Wrapper for the list of todos with vertical gap between items */}
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                        {todos.map((todo) => (
                          // Each todo needs a unique 'key' (todo.id) so React can track updates efficiently
                          <div key={todo.id}
                          className='w-full'
                          >
                            {/* Passes the individual 'todo' object as a prop to TodoItem */}
                            <TodoItem todo={todo} />
                          </div>
                        ))}
                    </div>
                </div>
            </div>
    </TodoProvider>
  )
}

// Exports App so main.jsx can render it
export default App