# Mapboard GIS website

The website and documentation for the Mapboard GIS iPad app: Vike, React,
TypeScript and SASS, prerendered to static files. It follows the structure and
code style of [Macrostrat's website](https://github.com/UW-Macrostrat/web), and
uses the same breadcrumb header, components and design tokens. This repository
is public; the app's is not, so don't describe unreleased work here.

`README.md` has the commands. `CONTRIBUTING.md` has the conventions for content.

## Layout

- `content/`: every page's prose, with its order and labels in frontmatter, and
  structured content in `content/data/`. Nothing here depends on React.
- `iOS-releases/`: release notes. **The app bundles `versions.json`** and links
  to `/docs/ios/releases/<version>`, `/privacy` and `/terms-of-service`; keep
  its path and shape, and those addresses.
- `packages/text-toolchain/`: markdown compilation, adapted from Macrostrat's.
- `pages/`: Vike routes. `pages/content` serves all of `content/`; the home page
  and release pages have routes of their own.
- `src/content/`: finds, renders and describes a content page. `navigation.ts`
  derives the navigation; `slots.ts` lists components that prose can place.
- `src/layouts/`, `src/components/`, `src/styles/`: page frames, components,
  tokens.
- `src/site.ts`: links and facts that several parts of the site need.

Markdown is rendered once, on the server, and injected as HTML. Components in it
(callouts, slots) are **not hydrated**, so they can't hold state or handlers.

## Conventions

- Put prose in `content/`, never in a component.
- Hyperscript (`@macrostrat/hyper`), not JSX, in `.ts` files. Import `h` from
  the component's `.module.sass` to use its classes.
- Look for a component in Blueprint, `@macrostrat/ui-components` or
  `@macrostrat/vike-navigation` before writing one.
- Name functions and exports, and put the most important function first.
- Avoid inline ternaries in markup; assign the variant above it.
- Style with `--pz-` tokens and the mixins in `src/styles/_type.sass`; no
  literal colors outside `src/styles/_paleozoic.sass`. Check both themes and a
  phone width.
- Blueprint styles `.bp6-dark a`. To color a link in a module, use `a:any-link`
  or another selector that outranks it; a tie depends on stylesheet order.
- Sentence case for headings and labels.
- Comments say why, not what.

## Checking a change

`yarn build && yarn check` renders every page, then checks types, internal links
and anchors. An unknown slot or a card without a link fails the build.
