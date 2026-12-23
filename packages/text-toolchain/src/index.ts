import mdx from "@mdx-js/rollup";
import directive from "remark-directive";
import frontmatter from "remark-frontmatter";
import gfm from "remark-gfm";
import smartypants from "remark-smartypants";
import rehypeSlug from "rehype-slug";
import rehypeRaw from "rehype-raw";
import { nodeTypes } from "@mdx-js/mdx";
import { join } from "path";

import callouts from "./remark-callouts.ts";
import figures from "./remark-figures.ts";
import relativeLinks from "./remark-relative-links.ts";
import slotMarkers from "./remark-slot-markers.ts";
import mediaSources from "./rehype-media-sources.ts";
import { buildPageIndex } from "./utils.ts";

export { buildPageIndex };
export type { ContentPage, PageIndex } from "./utils.ts";

interface TextToolchainOptions {
  /** The tree of pages. */
  contentDir: string;
  /** Release notes: the same markdown, plus `:::note` directives. */
  releasesDir: string;
  /** Where documentation media lives; pages reference it by this URL. */
  mediaStore: string;
  /** Where the site loads that media from. Defaults to the store itself. */
  mediaBase?: string;
}

/** Vite plugins that compile markdown files to React components. */
export default function viteTextToolchain({
  contentDir,
  releasesDir,
  mediaStore,
  mediaBase = mediaStore,
}: TextToolchainOptions) {
  const pages = Object.values(buildPageIndex(contentDir));
  const permalinks = new Map(
    pages.map(({ contentFile, href }) => [contentFile, href])
  );
  const permalinkForFile = (file: string) => permalinks.get(file);

  const syntaxPlugins = [
    [frontmatter, { type: "yaml", marker: "-" }],
    gfm,
    smartypants,
    // First, so that an image after a callout's marker starts its paragraph
    callouts,
    figures,
    // `<!-- slot: Name -->` -> an empty marker that pages place components at.
    slotMarkers,
  ];

  const rehypePlugins = [
    // Raw HTML in plain markdown is rendered rather than dropped.
    [rehypeRaw, { passThrough: nodeTypes }],
    // Heading ids, for links and the "On this page" list.
    rehypeSlug,
    [mediaSources, { mediaStore, mediaBase }],
  ];

  const shared = { rehypePlugins, mdExtensions: [".md"], mdxExtensions: [] };

  return [
    mdx({
      ...shared,
      include: join(contentDir, "**/*.md"),
      remarkPlugins: [
        // `[Topology](topology.md)` between pages -> their addresses.
        [relativeLinks, { contentDir, permalinkForFile }],
        ...syntaxPlugins,
      ],
    } as any),
    {
      ...mdx({
        ...shared,
        include: join(releasesDir, "*.md"),
        // Not used for pages: `:name` in ordinary prose reads as a directive.
        remarkPlugins: [directive, ...syntaxPlugins],
      } as any),
      name: "text-toolchain:releases",
    },
  ];
}
