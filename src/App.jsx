import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
// import PizzaOfTheDay from "./PizzaOfTheDay";
// import Pizza from "./Pizza";
// import Order from "./Order";
// import Header from "./Header";
// import { CartContext } from "./contexts";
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

const router = createRouter({ routeTree });

const App = () => {
  return (
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
};

const container = document.getElementById("root");
const root = createRoot(container); /* does this create a shadow */
root.render(<App />); /* attach that shadow to the root */

// React -> universal interface
// React-DOM -> specific rendering layers
