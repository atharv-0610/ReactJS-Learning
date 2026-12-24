// 1. Brings in useParams from React Router to read dynamic values straight from the URL
import { useParams } from 'react-router-dom'

function User() {
    // 2. Pulls 'userid' from the URL (must match the exact name ':userid' in main.jsx's <Route path='user/:userid' />)
    const {userid} = useParams()

  return (
    // Displays whatever value was typed in the URL after /user/ (e.g., /user/atharv -> "User: atharv")
    <div className='bg-gray-600 text-white text-3xl p-4'>User: {userid}</div>
  )
}

export default User