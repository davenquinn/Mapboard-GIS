# Mapboard GIS

<img alt="Mapboard GIS logo" src="public/img/mapboard-icon.png" width="200" height="200" />

## [Mapboard GIS project website](https://mapboard-gis.app)

This is the public issue tracking repository for the **Mapboard GIS** iPad app,
which is a next-generation user interface for drawing geologic maps. It was
created to support the research of [Daven Quinn](https://davenquinn.com) and the
[Macrostrat](https://macrostrat.org) group.

### [Create an issue](https://github.com/davenquinn/Mapboard-GIS/issues)

### [Start a discussion](https://github.com/davenquinn/Mapboard-GIS/discussions)

## The website

This repository also holds the project website and documentation: a static site
built with [Vike](https://vike.dev) and
[Macrostrat's web components](https://github.com/UW-Macrostrat/web-components).
Its pages are the markdown files in [`content/`](content).

```sh
corepack enable     # once, for Yarn 4
yarn install
yarn dev            # http://localhost:3000
yarn build          # the static site, in dist/client
yarn check          # types, and every internal link (after a build)
```

- To write or edit a page, see [CONTRIBUTING.md](CONTRIBUTING.md).
- To change how the site works, see [AGENTS.md](AGENTS.md).

### Deployment

Vercel builds the site as [`vercel.json`](vercel.json) describes; old addresses
are redirected there too. The build reads two optional variables:

| Variable              | Purpose                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------- |
| `VITE_GA_TRACKING_ID` | Turns on Google Analytics. `NEXT_PUBLIC_GA_TRACKING_ID`, its earlier name, also works.    |
| `MEDIA_BASE`          | Where the site loads media from, if not the object store. `/media` uses the local folder. |
