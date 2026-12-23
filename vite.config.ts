import revisionInfo from "@macrostrat/revision-info-webpack";
import hyperStyles from "@macrostrat/vite-plugin-hyperstyles";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import path from "node:path";
import vike from "vike/plugin";
import { defineConfig } from "vite";
import textToolchain from "./packages/text-toolchain/src/index.ts";
import { mediaStore, repositoryURL } from "./src/site.ts";

const root = import.meta.dirname;

const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf-8"));
const macrostratPackages = Object.keys(pkg.dependencies).filter((name) =>
  name.startsWith("@macrostrat/")
);

setupEnvironmentVariables();

export default defineConfig({
  resolve: {
    alias: { "~": path.join(root, "src") },
    dedupe: [
      "react",
      "react-dom",
      // One icon registry, so preloaded icons match the server's markup
      "@blueprintjs/core",
      "@blueprintjs/icons",
      ...macrostratPackages,
    ],
  },
  plugins: [
    vike(),
    react(),
    hyperStyles(),
    textToolchain({
      contentDir: path.join(root, "content"),
      releasesDir: path.join(root, "iOS-releases"),
      mediaStore,
      mediaBase: process.env.MEDIA_BASE,
    }),
  ],
  ssr: {
    noExternal: macrostratPackages,
  },
});

/** Values from the build environment that the client reads, which Vite passes
 * along when they are prefixed with `VITE_`. */
function setupEnvironmentVariables() {
  for (const [key, value] of Object.entries(revisionInfo(pkg, repositoryURL))) {
    // The values are JSON, for use with `define`
    process.env["VITE_" + key] = JSON.parse(value as string);
  }
  // The name this variable had when the site ran on Next.js, which the hosting
  // environment may still use.
  process.env.VITE_GA_TRACKING_ID ??=
    process.env.NEXT_PUBLIC_GA_TRACKING_ID ?? "";
}
