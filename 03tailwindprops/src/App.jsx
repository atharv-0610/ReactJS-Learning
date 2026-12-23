import './App.css'
// 1. Brings in your reusable Card component from the components folder
import Card from './components/card.jsx'

function App() {
  return (
    // Fragment (<>...</>) groups multiple elements without adding an extra <div>
    <>
      {/* Tailwind CSS test heading: green background, black text, padding, rounded corners, bottom margin */}
      <h1 className='bg-green-400 text-black p-4 rounded-xl mb-4'>Tailwind test</h1>

      {/* 2. Passing custom props: shows "chaiaurcode" and custom button text "click me" */}
      <Card username="chaiaurcode" btnText="click me" />

      {/* 3. Omitting btnText: shows "hitesh" and falls back to the default "visit me" set inside Card.jsx */}
      <Card username="hitesh" />
    </>
  )
}

export default App