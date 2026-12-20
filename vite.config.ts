import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

import { prerender } from "./build/prerender";
import { cloudflare } from "@cloudflare/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), cloudflare(), prerender()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});