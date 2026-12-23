// 1. Brings in the 'Chai' component from chai.js / chai.jsx
import Chai from "./chai"

function App() {
  // 2. A normal JavaScript variable (ready to be used inside JSX with curly braces {username})
  const username = "chai aur code"

  return (
    // 3. React Fragment (<> ... </>):
    // React only lets you return ONE parent element.
    // This empty wrapper groups multiple tags (<Chai/>, <h1>, <p>) without adding an extra <div> to the HTML.
    <>
    <Chai/>
    <h1>chai aur react </h1>
    <p>test para</p>
   </>
  )
}

// 4. Shares 'App' so main.jsx can import and display it on the page
export default App