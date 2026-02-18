import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Entry and build config live here; source is in ../chat-ui
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: path.resolve(__dirname, "../chat-ui/src/index.ts"),
      name: "BubblesChat",
      fileName: "bubbles-chat",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        globals: { react: "React", "react-dom": "ReactDOM" },
        assetFileNames: "style.[ext]",
      },
    },
    cssCodeSplit: true,
    sourcemap: true,
  },
});
