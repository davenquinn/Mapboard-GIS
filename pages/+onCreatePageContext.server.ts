import { getBreadcrumbs } from "@macrostrat/vike-navigation";
import type { PageContextServer } from "vike/types";
import { isPageAddress } from "~/content/addresses";

/** Match a page at each ancestor of the current address, for the header. */
export async function onCreatePageContext(pageContext: PageContextServer) {
  const crumbs = await getBreadcrumbs(pageContext);
  // The content route matches any address, including `/docs/ios`.
  pageContext.breadcrumbs = crumbs.filter((crumb) => isPageAddress(crumb.url));
}
