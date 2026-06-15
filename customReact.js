// A simple implementation of a custom React-like rendering function

function customRender(reactElement, container) {

    /*
    
    A simple implementation that only handles anchor elements with specific props and children
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    domElement.setAttribute('href', reactElement.props.href)
    domElement.setAttribute('target', reactElement.props.target)
    container.appendChild(domElement)

    */

    // A more generic implementation that can handle any type of element and props
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children

    // Set the properties
    for (const prop in reactElement.props) {
        if ( prop === 'children' ) continue // Skip children prop
        domElement.setAttribute(prop, reactElement.props[prop])
    }

    container.appendChild(domElement)
}

// Element to be rendered

const reactElement = {
    type: 'a',
    props: {
        href: 'https://www.google.com',
        target: '_blank'
    },
    children: 'Click to visit google'
}

let mainContainer = document.querySelector('.root')

customRender(reactElement, mainContainer)