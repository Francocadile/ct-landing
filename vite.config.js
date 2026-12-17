// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { generarOgPages } from "./scripts/og-pages.mjs";

// Al terminar el build, crea las páginas con vista previa propia (dist/og/*.html)
const ogPages = () => ({
  name: "og-pages",
  apply: "build",
  closeBundle() {
    generarOgPages();
  },
});

export default defineConfig({
  plugins: [react(), ogPages()],
});
