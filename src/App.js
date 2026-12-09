const App = () => { /* create an App component, it is like a stamp, reusable */
  return React.createElement(
    "div", /* element */
    {}, /*attributes */
    React.createElement("h1", {}, "Padre Gino's") /* children */
  )
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container); /* does this create a shadow */
root.render(React.createElement(App)); /* attach that shadow to the root */

// React -> universal interface
// React-DOM -> specific rendering layer