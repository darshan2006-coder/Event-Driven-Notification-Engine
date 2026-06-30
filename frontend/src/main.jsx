import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { Toaster } from "react-hot-toast";

import App from "./App.jsx";
import "./index.css";

import {
  NotificationProvider
} from "./context/NotificationContext";

createRoot(
  document.getElementById("root")
).render(

  <StrictMode>

    <BrowserRouter>

      <NotificationProvider>

        <App />

        <Toaster position="top-right" />

      </NotificationProvider>

    </BrowserRouter>

  </StrictMode>

);