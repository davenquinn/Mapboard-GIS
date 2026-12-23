import h from "@macrostrat/hyper";

export function GoogleFonts() {
  /** The fonts of the Macrostrat design system. */
  const fonts: string[] = [
    "Geologica:wght,CRSV@100..900,0",
    "Maven+Pro:wght@400..900",
    "PT+Serif:ital,wght@0,400;0,700;1,400;1,700",
  ];

  const fontStr = fonts.join("&family=");
  const href = `https://fonts.googleapis.com/css2?family=${fontStr}&display=swap`;

  return h([
    h("link", {
      rel: "preconnect",
      href: "https://fonts.googleapis.com",
    }),
    h("link", {
      rel: "preconnect",
      href: "https://fonts.gstatic.com",
      crossOrigin: "true",
    }),
    h("link", {
      href,
      rel: "stylesheet",
    }),
  ]);
}
