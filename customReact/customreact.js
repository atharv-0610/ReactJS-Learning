// 1. CUSTOM RENDERER: Builds a real HTML element from our plain JS object and puts it on the page
function customRender(reactElement, container){
    /*
    // Old hardcoded way: Only works for <a> tags because 'href' and 'target' are typed manually
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    domElement.setAttribute('href', reactElement.props.href)
    domElement.setAttribute('target', reactElement.props.target)

    container.appendChild(domElement)
    */

    // Better dynamic way: Works for ANY HTML tag (<a>, <h1>, <div>, etc.)
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children

    // Loops through every setting inside 'props' and attaches it to the HTML element automatically
    for (const prop in reactElement.props) {
        if (prop === 'children') continue; // Skips 'children' so it doesn't get added as a broken HTML attribute
        domElement.setAttribute(prop, reactElement.props[prop])
    }

    // Finally puts the finished element inside the #root box on the webpage
    container.appendChild(domElement)
}

// 2. FAKE REACT ELEMENT: A plain JS object describing what HTML tag we want to create
// (This is similar to what React builds behind the scenes from your JSX!)
const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click me to visit google'
}

// 3. Grabs the empty <div id="root"></div> from index.html
const mainContainer = document.querySelector('#root')

// 4. Runs our function to draw 'reactElement' inside '#root'
customRender(reactElement, mainContainer)