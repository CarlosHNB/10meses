import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// ─────────────────────────────────────────────────────────────
//  BUILD ESTÁTICO PARA GITHUB PAGES (cópia independente do
//  projeto do Lovable — este NÃO é o repo conectado ao Lovable).
//
//  O site fica em https://<usuario>.github.io/10meses/
//  Se o repositório no GitHub tiver OUTRO nome, troque o valor
//  de `base` abaixo para "/NOME-DO-REPO/" e refaça o build.
// ─────────────────────────────────────────────────────────────
export default defineConfig({
  base: "/10meses/",
  plugins: [tanstackRouter(), react(), tailwindcss(), tsconfigPaths()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});
