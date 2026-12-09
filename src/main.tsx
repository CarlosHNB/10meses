import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

// Entrada do app em modo estático (SPA) — sem SSR, pronto para o GitHub Pages.
const router = getRouter();
const container = document.getElementById("root");

if (!container) {
  throw new Error("Elemento #root não encontrado no index.html");
}

createRoot(container).render(<RouterProvider router={router} />);
