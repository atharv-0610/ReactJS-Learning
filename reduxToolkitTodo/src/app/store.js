// Brings in configureStore from Redux Toolkit to create the central Redux store
import {configureStore} from '@reduxjs/toolkit';
// Brings in the todoReducer (the default export from todoSlice.js) that knows how to update todos
import todoReducer from '../features/todo/todoSlice';

// Creates and exports the single Redux store for the whole app (used in main.jsx's <Provider store={store}>)
export const store = configureStore({
    // Tells the store which reducer controls its state (here, only todoReducer handles the todo list)
    reducer: todoReducer
})