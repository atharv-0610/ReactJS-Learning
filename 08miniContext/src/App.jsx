import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'
// 1. Brings in the Context Provider that will hold and share the user data across components
import UserContextProvider from './context/UserContextProvider'

function App() {
  return (
    // 2. Wrapping Login and Profile inside <UserContextProvider> gives both of them
    // direct access to the shared 'user' state (no need to pass props down manually)
    <UserContextProvider>
      <h1>React with Chai and share is important</h1>
      {/* Updates the shared user data when submitted */}
      <Login />
      {/* Reads and displays the shared user data */}
      <Profile />
    </UserContextProvider>
  )
}

export default App