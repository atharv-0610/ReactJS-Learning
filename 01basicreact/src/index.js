import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App.jsx'

// 1. A normal custom React component written right inside main.jsx
function MyApp(){
    return (
        <div>
            <h1>Custom App | chai</h1>
        </div>
    )
}

// 2. Old manual way: What React turns your JSX into behind the scenes (doesn't work directly in ReactDOM.render because React expects its own exact format)
// const ReactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'Click me to visit google'
// }

// 3. Direct JSX variable: Holds HTML-like UI that React can render directly
const anotherElement = (
    <a href="https://google.com" target='_blank'>Visit google</a>
)

const anotherUser = "chai aur react"

// 4. React's real behind-the-scenes syntax (React.createElement):
// Arguments in order: (tag name, attributes/props object, text/children, extra variables)
const reactElement = React.createElement(
    'a',
    {href: 'https://google.com', target: '_blank'},
    'click me to visit google',
    anotherElement // Inserts the element above inside this link
)

// 5. Grabs <div id="root"> in index.html and displays <App /> on the webpage
// (You can swap <App /> with reactElement, anotherElement, or <MyApp /> to test them!)
ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)