import React from "react";
import { createRoot } from "react-dom/client";
import Pizza from "./Pizza";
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
  /* create an App component, it is like a stamp, reusable */
  return React.createElement(
    "div",
    /* element */ {},
    /*attributes */ [
      React.createElement("h1", {}, "Padre Miguel") /* children */,
      React.createElement(Pizza, {
        name: "The Pepperoni Pizza",
        description: "some dope pizza",
      }),
      React.createElement(Pizza, {
        name: "Americano Pizza",
        description: "French fries and hot dogs, wtf Italy",
      }),
      React.createElement(Pizza, {
        name: "Chicken Pizza",
        description: "chicken nuggies on your pizza, wtf UK",
      }),
      React.createElement(Pizza, {
        name: "Baked Potato Pizza",
        description: "unholy potato mash, wtf Minnesota",
      }),
      React.createElement(Pizza, {
        name: "The Hawaiian",
        description: "pineapple and ham, wtf America",
      }),
    ],
  );
};

const container = document.getElementById("root");
const root = createRoot(container); /* does this create a shadow */
root.render(React.createElement(App)); /* attach that shadow to the root */

// React -> universal interface
// React-DOM -> specific rendering layers
