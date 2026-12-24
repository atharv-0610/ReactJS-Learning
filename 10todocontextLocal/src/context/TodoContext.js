// Brings in createContext (to make the shared data box) and useContext (to read from it)
import {createContext, useContext} from "react"

export const TodoContext = createContext(null)

// Custom hook: saves you from importing both 'useContext' and 'TodoContext' everywhere
// Components like TodoForm and TodoItem can just call useTodo() directly
export const useTodo = () => {
    // Returns the current values stored inside TodoContext
    return useContext(TodoContext)
}

// Shortcut export so App.jsx can wrap components with <TodoProvider> instead of <TodoContext.Provider>
export const TodoProvider = TodoContext.Provider