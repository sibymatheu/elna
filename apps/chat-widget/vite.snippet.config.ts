import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],
    server: {
      port: 3001,
    },
    envDir: path.resolve(__dirname, "../../"),
    define: {
      global: "window",
      "process.env": {},
    },
    build: {
      lib: {
        entry: "src/lib/index.ts",
        name: "ChatWidget",
        fileName: () => "snippet.js", // 👈 exact output filename
        formats: ["iife"],
      },
      outDir: "dist",
      emptyOutDir: false,
      rollupOptions: {
        external: [],
        output: {
          inlineDynamicImports: true,
          manualChunks: undefined,
        },
      },
      minify: true,
    },
  };
});
