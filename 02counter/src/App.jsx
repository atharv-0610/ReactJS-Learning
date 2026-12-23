// 1. Brings in the 'useState' hook so React can update the screen when data changes
import { useState } from 'react'
import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // 2. Creates a state variable 'counter' starting at 15, plus 'setCounter' to update it everywhere on screen
  const [counter, setCounter] = useState(15)

  // Normal JS variable (commented out): Changing this would NOT update the UI in React!
  //let counter = 15

  const addValue = () => {
    //counter = counter + 1

    // 3. INTERVIEW CLASSIC (Updater Callback):
    // Passing a function (prevCounter => prevCounter + 1) makes React take the latest updated value each time.
    // Result: One click jumps the counter up by +4 (15 -> 19) instead of batching all 4 into just +1!
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
    setCounter(prevCounter => prevCounter + 1)
  }

  const removeValue = () => {
    // Subtracts 1 directly from the current value and triggers a screen update
    setCounter(counter - 1)
  }
  
  return (
    // Fragment (<>...</>) wraps multiple elements without adding an extra <div>
    <>
      <h1>Chai aur react</h1>
      {/* Updating 'counter' automatically refreshes ALL 4 places where {counter} is shown */}
      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>
        Add value {counter}
      </button> 
      <br />
      <button onClick={removeValue}>
        remove value {counter}
      </button>
      <p>footer: {counter}</p>
    </>
  )
}

export default App