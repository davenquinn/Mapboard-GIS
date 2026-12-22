import {
  navigationMeta,
  navigationPassToClient,
} from "@macrostrat/vike-navigation";
import vikeReact from "vike-react/config";
import type { Config } from "vike/types";
import { siteName } from "../src/site";

export default {
  title: siteName,
  extends: [vikeReact],
  // The site is static: every page is rendered when it is built.
  prerender: true,
  passToClient: [...navigationPassToClient],
  meta: { ...navigationMeta },
} satisfies Config;
