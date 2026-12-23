import { useState } from "react"


function App() {
  // 1. State variable 'color' starts as "olive".
  // Calling 'setColor("red")' updates the value AND tells React to repaint the background
  const [color, setColor] = useState("olive")

  return (
    // 2. Full-screen wrapper: 'duration-200' makes color changes fade smoothly (200ms).
    // Inline style={{backgroundColor: color}} applies whatever color is currently in state
    <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}
    >
      {/* 3. Outer bar: pinned near the bottom (bottom-12) and centered horizontally across the screen */}
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        {/* 4. White pill container holding the color buttons with spacing (gap-3) and rounded edges */}
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          {/* 5. INTERVIEW TIP: onClick expects a FUNCTION, not a direct call.
              Writing () => setColor("red") waits for the click before running.
              (Writing onClick={setColor("red")} would run immediately and break!) */}
          <button
          onClick={() => setColor("red")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "red"}}
          >Red</button>
          <button
          onClick={() => setColor("green")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "green"}}
          >Green</button>
          <button
          onClick={() => setColor("blue")}
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{backgroundColor: "blue"}}
          >Blue</button>
        </div>
      </div>
    </div>
  )
}

export default App