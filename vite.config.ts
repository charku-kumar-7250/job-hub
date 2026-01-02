import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  base: "/admin-job-hub/", // For GitHub Pages deployment
  plugins: [react()], // 🔴 lovable-tagger REMOVE
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});