// Brings in createSlice (to bundle state + reducers + actions) and nanoid (to generate unique IDs)
import {createSlice, nanoid } from '@reduxjs/toolkit';

// Starting state of this slice when the app first loads
const initialState = {
    // Array of todos containing one default starter item
    todos: [{id: 1, text: "Hello world"}]
}



// Creates and exports the 'todo' slice
export const todoSlice = createSlice({
    // Name of this slice (used as a prefix for generated action types like 'todo/addTodo')
    name: 'todo',
    // Connects the starting state defined above
    initialState,
    // Functions that describe how the state can be updated
    reducers: {
        // Runs when AddTodo dispatches addTodo(input)
        // 'state' is the current slice state; 'action' carries the data passed in (action.payload)
        addTodo: {
            // Assign the ID once so replaying an action produces the same todo.
            prepare(text) {
                return { payload: text, meta: { id: nanoid() } }
            },
            reducer(state, action) {
                state.todos.push({ id: action.meta.id, text: action.payload })
            },
        },
        // Runs when Todos dispatches removeTodo(todo.id)
        removeTodo: (state, action) => {
            // Replaces state.todos with a new array keeping every item EXCEPT the one matching action.payload (the id)
            state.todos = state.todos.filter((todo) => todo.id !== action.payload )
        },
    }
})

// Exports individual action creators so components (AddTodo.jsx, Todos.jsx) can dispatch them
export const {addTodo, removeTodo} = todoSlice.actions

// Exports the combined reducer so store.js can register it
export default todoSlice.reducer