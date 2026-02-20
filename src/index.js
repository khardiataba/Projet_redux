import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux"; // Pour connecter Redux à React
import store from "./redux/store";      // Import du store
import "./index.css";                    // TailwindCSS

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // Provider rend Redux disponible à toute l'application
  <Provider store={store}>
    <App />
  </Provider>
);