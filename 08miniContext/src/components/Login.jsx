import React, {useState, useContext} from 'react'
// 1. Brings in the shared UserContext so this component can update the global 'user' data
import UserContext from '../context/UserContext'

function Login() {
    // 2. Local state just to track what the user is typing inside these two inputs
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    // 3. Pulls only the 'setUser' updater function out of UserContext
    // (No need to pull 'user' here because Login only WRITES data, it doesn't display it)
    const {setUser} = useContext(UserContext)

    // 4. Runs when Submit is clicked: saves {username, password} into the shared Context
    const handleSubmit = (e) => {
        e.preventDefault()              // Stops default button/form page refresh behavior
        setUser({username, password})   // Pushes the data into Context so <Profile /> can read it
    }

  return (
    <div>
        <h2>Login</h2>
        {/* Controlled input: value comes from state, typing updates state */}
        <input type='text'
        value={username}
        onChange={(e) => setUsername(e.target.value) }
        placeholder='username'  />
        {" "}
        <input type='text' 
        value={password}
        onChange={(e) => setPassword(e.target.value) }
        placeholder='password'  />
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login