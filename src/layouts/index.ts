import { ToolbarButton, DarkModeButton } from "@macrostrat/ui-components";
import { SitePageHeader } from "@macrostrat/vike-navigation";
import classNames from "classnames";
import type { ReactNode } from "react";
import { appStoreURL } from "~/site";
import { Footer } from "./footer";
import h from "./main.module.sass";

interface PageProps {
  children?: ReactNode;
  className?: string;
}

/** A page under the breadcrumb header, whose large title collapses into a bar
 * that stays with the reader. */
export function ContentPage({ children, className }: PageProps) {
  return h("div.page", { className }, [
    // A direct child of the page, which bounds the sticky bar. It spans the
    // page while its content keeps to the column.
    h(SitePageHeader, {
      variant: "hybrid",
      width: "constrained",
      className: "page-header",
      actions: h(HeaderActions),
    }),
    h("div.page-inner", [h("main.main", children), h(Footer)]),
  ]);
}

/** The home page carries the site's title itself, so it has no trail. */
export function HomePage({ children, className }: PageProps) {
  return h("div.page", { className: classNames("home-page", className) }, [
    h("div.page-inner", [
      h("header.masthead", [
        h("img.masthead-icon", { src: "/img/mapboard-icon-256.png", alt: "" }),
        h("h1.masthead-title", ["Mapboard ", h("span.masthead-suffix", "GIS")]),
        h("div.masthead-actions", h(HeaderActions)),
      ]),
      h("main.main", children),
      h(Footer),
    ]),
  ]);
}

function HeaderActions() {
  return h([
    h(ToolbarButton, {
      key: "about",
      href: "/about",
      icon: "info-sign",
      text: "About",
      variant: "minimal",
    }),
    h(ToolbarButton, {
      key: "guide",
      href: "/docs",
      icon: "manual",
      text: "User guide",
      variant: "minimal",
    }),
    h(ToolbarButton, {
      key: "app",
      href: appStoreURL,
      icon: "download",
      text: "Get the app",
      variant: "minimal",
    }),
    h(DarkModeButton, {
      key: "theme",
      variant: "minimal",
      active: false,
      allowReset: true,
      showText: false,
      "aria-label": "Switch between light and dark",
    }),
  ]);
}
