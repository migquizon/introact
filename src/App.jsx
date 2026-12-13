import React from "react";
import { createRoot } from "react-dom/client";
// import Pizza from "./Pizza";
import Order from "./Order";
// Vanilla React Components

/*
const Coffee = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, props.name),
    React.createElement("p", {}, props.description),
  ]);
};

const Pastry = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, props.name),
    React.createElement("p", {}, props.description),
  ]);
};

 */

const App = () => {
  return (
    <div>
      <h1>Padre Miguel's - Order Now</h1>
      <Order />
      {/* <Pizza
        name="Pepperoni"
        description="pep, cheese"
        image={"/public/pizzas/pepperoni.webp"}
      />*/}
    </div>
  );
};

const container = document.getElementById("root");
const root = createRoot(container); /* does this create a shadow */
root.render(<App />); /* attach that shadow to the root */

// React -> universal interface
// React-DOM -> specific rendering layers
