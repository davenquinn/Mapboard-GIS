/** Facts about the site that more than one part of it needs. Links and labels
 * live here; prose belongs in `content/`. */

export const siteName = "Mapboard GIS";
export const siteDescription = "Draw your maps into GIS";

/** Where screenshots and videos are kept. Pages reference them by this URL. */
export const mediaStore =
  "https://sfo2.digitaloceanspaces.com/mapboard-gis-assets";

export const repositoryURL = "https://github.com/davenquinn/Mapboard-GIS";
export const appStoreURL =
  "https://apps.apple.com/us/app/mapboard-gis/id1446188315";
export const testFlightURL = "https://testflight.apple.com/join/0TfVlWyN";

export const releasesPath = "/docs/ios/releases";

export interface NavLinkItem {
  href: string;
  text: string;
}

export const guideLinks: NavLinkItem[] = [
  { href: "/docs", text: "Getting started" },
  { href: "/docs/projects", text: "Projects" },
  { href: "/docs/map-interface", text: "Map interface" },
  { href: "/docs/topology", text: "Topology" },
  { href: releasesPath, text: "Releases" },
];

export const aboutLinks: NavLinkItem[] = [
  { href: "/about", text: "Motivation" },
  { href: "/about/features", text: "Features" },
  { href: "/about/interop", text: "Interoperability" },
  { href: "/about/pricing", text: "Pricing" },
  { href: "/about/gallery", text: "Gallery" },
  { href: "/about/roadmap", text: "Roadmap" },
];

export const projectLinks: NavLinkItem[] = [
  { href: appStoreURL, text: "App Store" },
  { href: repositoryURL, text: "GitHub" },
  { href: "https://macrostrat.org", text: "Macrostrat" },
  { href: "/privacy", text: "Privacy policy" },
  { href: "/terms-of-service", text: "Terms of service" },
];
