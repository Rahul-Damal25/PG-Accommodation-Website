import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Provide } from "../Store/Store.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById("root")).render(
  <Provide>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    
  </Provide>,
);
