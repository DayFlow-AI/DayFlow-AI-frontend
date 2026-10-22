import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import * as path from "node:path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "http://172.30.89.110:8000",
        changeOrigin: true,
      },
      "/ws": {
        target: "http://172.30.89.110:8000",
        ws: true,
      },
    },
  },
});
