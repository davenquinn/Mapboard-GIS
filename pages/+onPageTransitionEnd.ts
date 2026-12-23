import type { PageContextClient } from "vike/types";
import { trackPageView } from "~/analytics";

export function onPageTransitionEnd(pageContext: PageContextClient) {
  trackPageView(pageContext.urlPathname);
}
