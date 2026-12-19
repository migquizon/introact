# Introact

This repository contains the files and source code for the course Complete Intro To React on Master.dev.

### Notes

- Props - properties and way to pass data and config to a components, for flexibility and reusability
- React combines model, view, and view model into a single component, encapsulating all logic for a small of piece of functionality in one place
- Hooks - interactiviy and side effects; special function to use state and other React features.
  - must be called in the same order every time and cannot be placed inside conditionals, loops, other control structures
  - must be always called at the top level
  - depend on strict ordering to track state correctly
  - state values could be mixed up between different hook calls if called conditionally
- Two-way data binding is explicit state management in React. Needs state setters from a hook useState.
- useState - returns an array with the current state value and a function that state.
- useEffect - allows you to say "render this component first, then do something (effect)"
  - render the ui, then make an API request to intialize list of pizzas
  - actions outside the normal render cycle
  - expects callback to either return undefined or clean up function, or use an outside async function then call it.
- Key prop helps to identify which items have changed, added, removed. It's like tracking device for React, to efficiently update the DOM.
- Key concept of data flow in React components, one-way data flow, from parent to child, cannot directly modified by child components
- Context is a way to pass data through the component tree without passing props manually at every level
  - appropriately used in App level state that affects multiple components across the entire application
  - user authentication, theme settings
  - use sparingly, causing data flow less explicit
  - prop drilling is preferred
  - hook this into the fiber to consume context values
