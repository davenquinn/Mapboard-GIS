# Writing for the website

Pages are markdown files in `content/`. A file's path is its address:
`content/docs/projects/file-format.md` is `/docs/projects/file-format`, and
`index.md` stands for its folder. Files in `content/__drafts__` aren't
published.

## Frontmatter

```yaml
---
title: Project file format # the page's heading
navTitle: File format # a shorter name for breadcrumbs and navigation (optional)
order: 2 # position among the pages beside it (optional)
description: … # for search engines and link previews (optional)
---
```

The header, the sidebar, and the links to the previous and next pages all follow
from these. Start the body without a top-level heading; the title is shown
above.

## Links

Link to another page by its file, so the link also works on GitHub:
`[topology engine](topology.md)`. Release pages aren't in `content/`; use their
address: `[New in v3.3.0](/docs/ios/releases/3.3.0)`. A link that begins "New
in" is shown as a tag.

## Images and videos

Media is kept in an object store and referenced by its full URL. An image that
starts a paragraph is a figure, and the text after it is the caption:

```md
![right|250](https://sfo2.digitaloceanspaces.com/mapboard-gis-assets/docs/map-interface/topology-panel.png)
The **Topology settings** panel
```

In the brackets, separated by `|`: a width in pixels; `right` or `left`, to set
it beside the text; `plain`, for no frame; and alternative text. An `.mp4`
becomes a video that plays silently in a loop.

To add media, put the file in `media/` and run `make`, which adds it to
git-annex and uploads it. To see it before uploading, run
`MEDIA_BASE=/media yarn dev`.

## Callouts

```md
> [!note] Also `caution` and `warning`. Text after the brackets replaces the
> title.
```

Three kinds lay out their contents:

| Kind           | Contents                                                              |
| -------------- | --------------------------------------------------------------------- |
| `[!cards]`     | A list of links, each shown as a card: `- [Title](page.md): Details.` |
| `[!gallery]`   | Figures, set side by side                                             |
| `[!feature] …` | A headed panel, with its text beside its figure                       |

## Components and data

`<!-- slot: Name -->`, on a line of its own, places a component:
`AppStoreButton`, `TestFlightButton`, `ComparisonsTable` or `ReleaseHistory`.
The table's contents are in `content/data/comparisons.yaml`.

## Release notes

Release notes are `iOS-releases/version-*.md`. After adding or changing one, run
`yarn prepare:changelog` and commit the results, `iOS-releases/versions.json`
and `CHANGELOG.md`. The app bundles `versions.json` and shows the same text, so
release notes use only syntax that the app understands: `:::note` rather than
`[!note]`, and media by its path in the store (`/docs/v3-editing/topology.mp4`).
