---
title: Mapboard GIS
description: Draw your maps into GIS
---

**Mapboard GIS** is an iPad + Apple Pencil app for drawing geologic maps.
It combines the natural editing workflow of pen-and-paper mapping with
the precision, flexibility, and scale-independence of geospatial information
systems (GIS). Its forward-looking design helps beginner and expert
mappers produce topologically consistent geologic
maps at any scale.

<!-- slot: AppStoreButton -->

> [!cards]
> - [Read the manifesto](https://davenquinn.com/blog/2020/10/mapboard-gis):
>   **Mapboard GIS** was born out of frustration with both paper– and GIS-based mapping workflows.
> - [Watch the talk](https://www.youtube.com/watch?v=5TGNi530H5M):
>   The recorded GSA 2020 talk
> - [User guide](docs/index.md):
>   Getting started, projects, the map interface, and topology

## Features

> [!feature] Pen-based mapping
> **Mapboard GIS** hides its sophisticated spatial engine behind simple
> tools for drawing, erasing, and reshaping features.
> Quicker editing allows mapping time to be spent refining interpretations
> instead of fighting with technical tools.
>
> ![](https://sfo2.digitaloceanspaces.com/mapboard-gis-assets/mapboard-intro.mp4)

> [!feature] Topology-aware
> In current digital mapping workflows, contacts are fully digitized prior to
> "closing" linework to form unit polygons. The iterative topological
> solver within **Mapboard GIS** painlessly keeps the structure of the map consistent.
>
> ![](https://sfo2.digitaloceanspaces.com/mapboard-gis-assets/mapboard-topology.mp4)

> [!feature] Tether to desktop GIS
> Field mapping is important, but **Mapboard GIS** is even more powerful alongside a networked computer.
> Its _tethered mode_, backed by a PostGIS spatial database,
> allows work across massive datasets.
> The [**PostGIS Geologic Map** topology solver](https://github.com/davenquinn/PostGIS-Geologic-Map)
> can maintain a consistent map during editing, even during collaborative mapping!
>
> ![](https://sfo2.digitaloceanspaces.com/mapboard-gis-assets/tethered-mode.mp4)

> [!feature] Open by design
> **Mapboard GIS** conforms to open standards. It is backed by Spatialite and
> PostGIS databases, which are seamlessly readable by a wide range of GIS
> software. The [server components](https://github.com/davenquinn/mapboard-server)
> that drive its _tethered mode_ are
> simple and open-source, allowing
> customized integrations with external GIS systems.

> [!feature] A focused tool
> **Mapboard GIS** strives to bring hand-drawn geologic maps into the digital
> age, providing an elegant alternative to its namesake field equipment.
> [Many other apps](about/comparisons.md) already capably augment
> field notebooks, Brünton compasses, and navigational devices. We try not to
> reinvent the wheel — but going forward, we hope to integrate with other tools
> for seamless data-collection experiences.

## Pricing

**Mapboard GIS** is a powerful tool for field and desktop GIS, developed
by active geoscience researchers. Our $29.99/year **Full Version**
subscription helps defray the cost of development and sustain the project
over time. The demo version is limited to 50 edit operations per day.

> [!cards]
> - [See more pricing info](about/pricing.md)

<!-- slot: AppStoreButton -->
