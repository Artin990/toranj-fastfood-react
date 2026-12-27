import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import ShopProvider from "./Context/ShopContext";
import { AuthProvider } from "./Context/AuthContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ShopProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ShopProvider>
    </BrowserRouter>
  </StrictMode>
);