import { StrictMode } from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@/styles/global.css";
import { App } from "./App";

const rootEl = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const prerenderRoute = document
  .querySelector('meta[name="bc-prerender-route"]')
  ?.getAttribute("content");
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

if (
  rootEl.hasChildNodes() &&
  rootEl.innerHTML.trim() !== "<!--app-html-->" &&
  prerenderRoute === currentPath
) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
