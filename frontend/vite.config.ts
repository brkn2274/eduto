import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      "/api": { target: "http://127.0.0.1:8000", changeOrigin: true },
    },
  },
  build: {
    target: "es2020",
    cssMinify: true,
    // The one-page site and the pages beside it: /rehber (guide), /planim (planner), /veliler (parents)
    rollupOptions: {
      input: {
        main: "index.html",
        rehber: "rehber.html",
        planim: "planim.html",
        veliler: "veliler.html",
      },
    },
  },
});
