---
title: Project management
navTitle: Projects
order: 1
---

![right|300](https://sfo2.digitaloceanspaces.com/mapboard-gis-assets/docs/projects/project-list.jpg)
**Mapboard**'s project file list

The main screen of **Mapboard GIS** shows a list of available projects.
Entries in the list correspond to [`mapboard-project` files](file-format.md)
in the **Mapboard GIS** documents folder.

Selecting a project in the project list brings up the [map interface](../map-interface.md)
for that project, which will remain active until the project is closed.

The same set of project files can also be accessed through the **Files** app,
which allows moving, sharing and archiving projects.

![350](https://sfo2.digitaloceanspaces.com/mapboard-gis-assets/docs/projects/project-files.png)
Project files in the **Files**
app. Also note the 18 GB [`mbtiles` cached basemap](../basemaps.md)!

When attached to a
computer, Finder (Mac) or iTunes file sharing (Windows) can also be used
for file transfers. This is particularly valuable when transferring large
files such as [basemap imagery](../basemaps.md).

## Creating new projects

> [!cards]
> - [*New project* docs](new-project.md)

## Editing and sharing projects

At the project list, dragging an individual project card to the left exposes
actions for editing, deleting, and exporting that project.

![350](https://sfo2.digitaloceanspaces.com/mapboard-gis-assets/docs/projects/project-actions.jpg)
Dragging to show project-management actions

- The **Export** button opens a standard iOS _Share Sheet_, allowing
  projects to be copied outside of the app. One common operation
  is to transfer the files to another device with _AirDrop_. This is especially
  useful for quick backups or opening the project in desktop GIS programs.
- The **Edit** button opens the project-creation interface for modifying
  metadata for an existing project. The project's backend cannot be modified,
  with one exception: the server
  URL for a [_PostGIS_ tethered backend](../tethered-mode.md) can be adjusted.
