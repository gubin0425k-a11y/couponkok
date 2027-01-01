import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

const ROOT = process.cwd();

function copyRecursive(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function shapBlueAitPlugin(): Plugin {
  return {
    name: "shap-blue-ait-bundle",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return {
          html,
          tags: [
            {
              tag: "script",
              attrs: { type: "module", src: "/src/toss-bridge.ts" },
              injectTo: "head",
            },
          ],
        };
      },
    },
    closeBundle() {
      const outDir = path.join(ROOT, "dist");
      const staticFiles = [
        "styles.css",
        "app.js",
        "favicon.ico",
        "favicon.svg",
        "apple-touch-icon.png",
        "site.webmanifest",
        "og-image.png",
        "data/coupons.json",
      ];
      for (const rel of staticFiles) {
        copyRecursive(path.join(ROOT, rel), path.join(outDir, rel));
      }
      copyRecursive(path.join(ROOT, "assets"), path.join(outDir, "assets"));
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [shapBlueAitPlugin()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    assetsInlineLimit: 0,
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
});
