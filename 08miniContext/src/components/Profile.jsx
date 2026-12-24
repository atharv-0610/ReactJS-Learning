import React, {useContext} from 'react'
// 1. Brings in the shared UserContext so this component can read the global 'user' data
import UserContext from '../context/UserContext'

function Profile() {
    // 2. Pulls only the 'user' state out of UserContext
    // (No need to pull 'setUser' here because Profile only READS data, it doesn't change it)
    const {user} = useContext(UserContext)
    
    // 3. Conditional early return: if no one has logged in yet ('user' is null/empty),
    // show a simple prompt instead of crashing when trying to read user.username
    if (!user) return <div>please login</div>

    // 4. Once Login updates the context with {username, password}, show the welcome message
    return <div>Welcome {user.username}</div>
}

export default Profile