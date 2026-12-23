---
title: Roadmap
order: 6
---

**Mapboard GIS** is an early-stage project and we are constantly adding new features.
Head to the **Issue Tracker** to request a
new feature or improvement.

> [!cards]
> - [**Mapboard GIS** issue tracker](https://github.com/davenquinn/Mapboard-GIS/issues)
> - [**Changelog** for previous versions](/docs/ios/releases)

If you've got a great idea and a plan to implement it,
we can discuss ways to integrate your effort into the application's codebase.
Feel free to [contact us directly](mailto:dev@davenquinn.com) about this or anything else.

> [!note]
> We are working on a publication to describe the app, it's companion topological tools,
> and the iterative topology mapping technique. Stay tuned!

## Potential upcoming features

- A layer for text notes and schematic drawings on the map
- Ability to capture and edit sample locations  
  _This is a potential integration point with other apps._
- Some sort of GeoPDF basemap support
- A quicker onboard topology engine
- Some level of support for the [GeoPackage](https://www.geopackage.org/) format,
  which is similar to the Spatialite format that currently drives the map

### Education-focused features

- A project initialization user interface that guides
  the user towards appropriate map projections
- Modes to predefine map area and allowed scale range for digitizing
- A "simple" user-interface mode that hides features for map production

### Integrations with other systems

> [!note]
> We are particularly excited to integrate with other iOS applications
> such as [Rockd](https://rockd.org) and [StraboSpot](https://www.strabospot.org)
> to allow users to combine next-generation map management with data
> collection capabilities. More on this soon.

- Improved mapping symbology (e.g. patterns)
- Sharing data between the Spatialite (offline) and PostGIS (tethered) modes,
  potentially with change reconciliation algorithms.
- Macrostrat geologic maps overlay
