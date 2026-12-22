import "~/styles/core.sass";
import "@macrostrat/ui-components/style.css";
import "@macrostrat/vike-navigation/style.css";
import h from "@macrostrat/hyper";
import { DarkModeProvider } from "@macrostrat/ui-components";
import {
  SiteLogoLink,
  SiteNavigationProvider,
} from "@macrostrat/vike-navigation";
import type { ReactNode } from "react";
import { siteName } from "~/site";

const logo = h(SiteLogoLink, { src: "/img/mapboard-icon-256.png" });

export default function Layout({ children }: { children: ReactNode }) {
  return h(
    DarkModeProvider,
    h(SiteNavigationProvider, { siteName, logo }, children)
  );
}
