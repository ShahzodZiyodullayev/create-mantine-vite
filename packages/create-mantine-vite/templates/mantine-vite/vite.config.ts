import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";
import sitemap from "vite-plugin-sitemap";
import path from "node:path";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  plugins: [
    react(),
    visualizer({ open: false, template: "treemap" }),
    svgr(),
    sitemap({
      hostname: process.env.VITE_SITE_URL || "https://your-domain.com",
      dynamicRoutes: ["/", "/login", "/users"],
    }),
  ],
  resolve: {
    tsconfigPaths: true,
    alias: [{ find: "@", replacement: path.resolve(import.meta.dirname, "src") }],
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react",
              test: /node_modules[\/](react|react-dom|react-router|react-router-dom)[\/]/,
            },
            { name: "mantine", test: /node_modules[\/]@mantine[\/]/ },
            { name: "redux", test: /node_modules[\/](@reduxjs[\/]toolkit|react-redux)[\/]/ },
            { name: "fontawesome", test: /node_modules[\/]@fortawesome[\/]/ },
          ],
        },
      },
    },
  },
});
