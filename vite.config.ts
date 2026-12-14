import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// User site (abdullah1amer.github.io) is served from the domain root.
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    target: "es2020",
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: { react: ["react", "react-dom"], motion: ["framer-motion"] },
      },
    },
  },
});
