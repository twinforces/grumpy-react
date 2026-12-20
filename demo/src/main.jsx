import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryFetcherProvider } from "grumpy-react";
import { fetchQuery } from "./mockApi.js";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryFetcherProvider fetchQuery={fetchQuery}>
      <App />
    </QueryFetcherProvider>
  </StrictMode>,
);
