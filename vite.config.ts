import fs from "node:fs";
import path from "node:path";
import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

function cleanPrerenderPreviewPlugin(): Plugin {
  return {
    name: "clean-prerender-preview",
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const rawUrl = req.url?.split("?")[0] ?? "/";
        if (rawUrl !== "/" && !rawUrl.endsWith("/") && !path.extname(rawUrl)) {
          const candidate = path.resolve(__dirname, "dist", rawUrl.slice(1), "index.html");
          if (fs.existsSync(candidate)) {
            req.url = `${rawUrl}/index.html`;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [mdx(), react(), tailwindcss(), cleanPrerenderPreviewPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  ssr: {
    noExternal: ["lucide-react", "motion", "react-router", "react-router-dom"],
  },
});
