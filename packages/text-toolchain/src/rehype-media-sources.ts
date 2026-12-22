/** Point media at the place the site loads it from.
 *
 * Pages reference screenshots and videos by their address in the object store,
 * so they preview on GitHub and in an editor. The release notes, which the app
 * bundles too, use paths from the store's root (`/docs/v3-editing/topology.mp4`).
 * Both are rewritten to `mediaBase`. Anything else is served as written, and is
 * reported when the page is compiled.
 */
import { visit } from "unist-util-visit";

export interface MediaSourceOptions {
  mediaStore: string;
  mediaBase: string;
}

const MEDIA_TAGS = new Set(["img", "video", "audio", "source"]);

export default function rehypeMediaSources(options: MediaSourceOptions) {
  const store = withoutTrailingSlash(options.mediaStore);
  const base = withoutTrailingSlash(options.mediaBase);

  return (tree: any, file: { path?: string }) => {
    visit(tree, "element", (node: any) => {
      if (!MEDIA_TAGS.has(node.tagName)) return;
      const src = node.properties?.src;
      if (typeof src !== "string") return;
      if (src.startsWith(store + "/")) {
        node.properties.src = base + src.slice(store.length);
        return;
      }
      if (src.startsWith("/") && !src.startsWith("//")) {
        node.properties.src = base + src;
        return;
      }
      console.warn(
        `[text-toolchain] ${file.path}: media outside ${store}: ${src}`
      );
    });
  };
}

function withoutTrailingSlash(url: string) {
  return url.replace(/\/+$/, "");
}
