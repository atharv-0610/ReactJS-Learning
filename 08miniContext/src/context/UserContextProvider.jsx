import React from "react";
// 1. Brings in the empty UserContext box created in UserContext.js
import UserContext from "./UserContext";

// 2. Wrapper component: '{children}' represents whatever components you place inside
// <UserContextProvider>...</UserContextProvider> in App.jsx (like <h1>, <Login />, and <Profile />)
const UserContextProvider = ({children}) => {
    // 3. The shared state that holds the logged-in user (starts as null until Login submits)
    const [user, setUser] = React.useState(null)

    return(
        // 4. Broadcasts both 'user' (to read) and 'setUser' (to update) to all nested children
        <UserContext.Provider value={{user, setUser}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider