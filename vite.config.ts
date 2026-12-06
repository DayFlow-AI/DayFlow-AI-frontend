import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import * as path from "node:path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    allowedHosts: ["dayflow.kirirpy.tech"],
    proxy: {
      "/api": {
        target: "https://api.kirirpy.tech",
        changeOrigin: true,
      },
      "/ws": {
        target: "https://api.kirirpy.tech",
        ws: true,
      },
    },
  },
});
