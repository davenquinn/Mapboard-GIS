import { contentAddresses } from "~/content/server";

/** The home page has a route of its own. */
export function onBeforePrerenderStart(): string[] {
  return contentAddresses().filter((href) => href !== "/");
}
