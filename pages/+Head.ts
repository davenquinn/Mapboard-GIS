import h from "@macrostrat/hyper";
import { usePageContext } from "vike-react/usePageContext";
import { AnalyticsScripts } from "~/analytics";
import { mediaStore, siteDescription, siteName } from "~/site";
import { GoogleFonts } from "~/styles";

export default function Head() {
  const { title = siteName, description = siteDescription } = (usePageContext()
    .data ?? {}) as { title?: string; description?: string };
  const image = `${mediaStore}/mapboard-splash.png`;

  return h([
    h("link", { rel: "icon", type: "image/png", href: "/favicon-32x32.png" }),
    h("link", { rel: "shortcut icon", href: "/favicon.ico" }),
    h("meta", { name: "description", content: description }),
    h("meta", { property: "og:site_name", content: siteName }),
    h("meta", { property: "og:title", content: title }),
    h("meta", { property: "og:description", content: description }),
    h("meta", { property: "og:image", content: image }),
    h("meta", { name: "twitter:card", content: "summary_large_image" }),
    h("meta", { name: "twitter:creator", content: "@davenquinn" }),
    h(GoogleFonts),
    // The site has its own dark theme
    h("meta", { name: "darkreader-lock" }),
    // Paint the dark background before the stylesheets arrive. The class is set
    // in +bodyHtmlBegin.ts; the color is `--pz-black`.
    h("style", {
      dangerouslySetInnerHTML: {
        __html:
          ":where(body.bp6-dark){color-scheme:dark;background-color:#111418}",
      },
    }),
    h(AnalyticsScripts),
  ]);
}
