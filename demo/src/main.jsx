import { createElement, StrictMode } from "react";
import { createRoot } from "react-dom";
import { QueryFetcherProvider } from "grumpy-react";
import { fetchQuery } from "./mockApi.js";
import App from "./App.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";
import "./index.css";

const rootEl = document.getElementById("root");

function paintCrash(err) {
  const msg = err && err.stack ? String(err.stack) : String(err);
  if (rootEl && !rootEl.querySelector("h1")) {
    rootEl.textContent = msg;
  }
}

window.addEventListener("error", (e) => paintCrash(e.error || e.message));
window.addEventListener("unhandledrejection", (e) => paintCrash(e.reason));

createRoot(rootEl).render(
  createElement(
    StrictMode,
    null,
    createElement(
      ErrorBoundary,
      null,
      createElement(QueryFetcherProvider, { fetchQuery }, createElement(App)),
    ),
  ),
);
