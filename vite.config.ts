import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    lib: process.env.VITE_BUILD_LIB
      ? {
          entry: path.resolve(__dirname, "src/lib/index.ts"),
          name: "BubblesChat",
          fileName: "bubbles-chat",
        }
      : undefined,
    rollupOptions:
      process.env.VITE_BUILD_LIB
        ? {
            external: ["react", "react-dom"],
            output: {
              globals: { react: "React", "react-dom": "ReactDOM" },
            },
          }
        : undefined,
  },
});
