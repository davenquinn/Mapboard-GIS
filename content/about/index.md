---
title: Motivation and design
navTitle: About
---

Maps are a central part of the way geologists communicate their understanding
of the natural world. At their best, geological maps go beyond recording the
type of rocks at a specific location to express hypotheses about the
organization of rocks in time and space.

Lately, working geologists have been faced with an unappetizing choice:
to stick with a time-consuming analog process even in the face of accelerating
mapping demands and the need for digital outputs, or to fully commit to
overly proscriptive digital processes which degrade mapping from an interpretive
to a technical task.

**Mapboard GIS** is an iPad mapping system for drawing geospatial
information into a spatial database. It works both in a standalone,
field-ready mode and as a tethered client, with a paired desktop or
laptop handling geospatial operations. It is designed to support intuitive
editing and to make digitally composing geologic maps a quicker, more human-oriented process.

## Pen-based mapping

Drawing is an excellent geological mapping method because sketching allows
quick capture of complex spatial patterns. "Stream digitizing" is available
on other GIS platforms, and is reasonably effective when combined with
accessories such as Wacom graphics tablets, but the editing tools are geared
towards precision rather than fluidity.

![500](https://sfo2.digitaloceanspaces.com/mapboard-gis-assets/docs/line-drawing.mp4)
Drawing in
**Mapboard GIS** showcases the power of pen-based input.

Tablet-based computing enables new and richer capabilities for pen-based
input previously unattainable in computing.
**Mapboard GIS** fully utilizes the precision-capture capabilities of Apple's
iPad platform
to support painless drawing, erasing, and redrafting of linework. This
reduces the digital hurdles to making a well-designed map that faithfully
represents interpretations.

## Balancing power and simplicity

Bringing in computers can add a lot of complexity to field workflows, and
care must be taken not to overcomplicate the process or add new constraints.
This is especially true when integrating capable but dense GIS software.

In addition to streamlined stylus tools, tablet devices (particularly the
iPad platform) offer a stripped-down user interface that limits user-facing
complexity. iPads, much like their predecessor smartphones, run in a
single-app mode with only limited multitasking capabilities.

While openness and configurability are often prized computing features,
the simplicity of a tablet platform is a major benefit when
working in the field — a stripped-down digital process is less likely to
intrude on the real-world task at hand. The user interface and editing tools
of **Mapboard GIS** are simple enough not to intrude on users' field
processes.

Another potential side benefit purposefully simple software is easier use in
educational settings. We plan to explore this aspect further in the future.

## Topology-aware

One of the major hurdles to building a fully defined geologic map is
_topology_, the part of the mapping process where boundaries are joined to
fill space. In traditional GIS workflows, this process happens after all
linework is added to digitized and finalized. Even with the quicker drawing
tools provided by **Mapboard GIS**, this is a major technical obstacle, as it
prevents seeing the output of your mapping until you have finished entering
the data. Building a process where changes are reflected in topology as soon
as they are entered, will make it much simpler to see the effects of changes
in real time.

![500](https://sfo2.digitaloceanspaces.com/mapboard-gis-assets/mapboard-topology.mp4)
Topological
editing in action in **Mapboard GIS**

**Mapboard GIS** supports an innovative iterative mapping workflow. Its topological
engine can solve the boundaries of map polygons in real time, showing the output of the
mapping process as it is created. This also reduces the risk of propagating major topological
errors and eliminates the "data cleaning" that has to be done before
linework is closed and converted to polygons.

## Field and tethered modes

Field mapping is an important workflow for geologists, but a large amount of
map production happens back in the office. Both the core data-capture
workflow and the topological capabilities of the **Mapboard GIS** can be
powered either by an onboard GIS engine, or by a connection to a spatial
engine running on a networked computer. Because desktop computers can run
more powerful database software than tablets, this has benefits for speed,
data security, and interoperability. Real-time updates can allow editing
along other **Mapboard GIS** users and desktop GIS software.

## Building new interactions.

Somewhat weirdly for a geoscientist, my senior year of college, I took
a class on **INLS 318: Human-Computer Interaction**. This course made a
huge impression on me. Frustrations we have with digital processes are
often just boil down to poorly designed interfaces between user and machine.

Now when I see an imperfect digital process,
I have the urge to examine the process and try to find a better way.
Mapping is ripe for this kind of disruption — researchers' capabilities
are being limited by over-proscriptive computer systems, and much of the
problem is at the human-computer interface.

Now, I've elegantly solved my problem. So we've reached the second phase
of this exercise, where I see if this change in approach can transform
others' workflows as much as it has improved mine.

Field geological mapping can be a data-management headache, and capturing high-quality geospatial
information over a large mapping project is tricky.
**Mapboard GIS** allows quick and natural capture of mapping data
into user-defined line and polygon
types using the Apple Pencil, with a process flow comparable to working atop a
paper map. Data are saved to an industry-standard open-source spatial database:
_Spatialite_ in "field" mode or _PostGIS_ a on networked server in "tethered" mode.
Both of these data collections can be opened by standard **QGIS** or **ArcGIS**
desktop GIS software (ArcGIS can only connect to PostGIS in read-only mode); the PostGIS
backend additionally supports advanced collaborative mapping.

Custom tile layers including `MBTiles` files can be loaded
for field-accessible basemaps. Multiple projects can be managed on the same device
and shared with other devices. Mapping can be done in arbitrary spatial reference
systems.

## Does it replace a GIS system?

As its full name implies, Mapboard internally uses a sophisticated GIS system,
but it is not a fully realized system for managing geospatial data.

It prioritizes simple input over a fully realized set of tools. It also does not
have a system for managing feature attributes.

## Why?

Geologic maps are beautiful.
