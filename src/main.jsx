import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ShopeContextProvider } from "./Components/Context/shopContext.jsx";

createRoot(document.getElementById("root")).render(
  <ShopeContextProvider>
    <App />
  </ShopeContextProvider>,
);
