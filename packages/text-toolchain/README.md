# Text toolchain

Compiles the plain-markdown tree in `content/` and the release notes in
`iOS-releases/` for Vite. It is adapted from `@macrostrat-web/text-toolchain`,
in [Macrostrat's website](https://github.com/UW-Macrostrat/web) (MIT license),
and should be replaced by that package if it is ever published.

What differs from Macrostrat's:

- `remark-figures.ts`: an image on its own is a figure, with a caption.
- `remark-callouts.ts`: accepts Obsidian callout metadata, and the `:::note`
  directives that the release notes use.
- `rehype-media-sources.ts`: rewrites media URLs when the page is compiled,
  since this site is static and has no runtime configuration.
- Frontmatter places a page in the navigation: `order`, `navTitle` (see
  `utils.ts`).
- No search index, wikilinks or MDX.

The authoring conventions are described in `CONTRIBUTING.md`.
