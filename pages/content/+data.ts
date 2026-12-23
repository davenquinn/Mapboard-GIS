import type { PageContextServer } from "vike/types";
import { render } from "vike/abort";
import { getContentPage } from "~/content/server";

export async function data(pageContext: PageContextServer) {
  const page = await getContentPage(pageContext.urlPathname);
  if (page == null) throw render(404, "There is no page at this address.");
  return page;
}
