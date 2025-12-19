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
        fileName: "snippet",
        formats: ["es"],
      },
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, "./index.html"),

          ...(mode === "development"
            ? {
                widget: path.resolve(__dirname, "./widget.html"),
              }
            : {}),
        },
        output: {
          globals: {
            // Add any external globals if needed
          },
        },
      },
    },
  };
});
