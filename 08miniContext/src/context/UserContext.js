import React from 'react'

// 1. Creates an empty Context object (think of it as a global storage box)
// that lets components share data without passing props down level by level
const UserContext = React.createContext()

// 2. Exports it so UserContextProvider can fill it with data,
// and components like Login & Profile can read or update it
export default UserContext;