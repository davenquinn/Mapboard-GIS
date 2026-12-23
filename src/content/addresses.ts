import { contentAddresses } from "./server";
import { releases } from "./releases";
import { releasesPath } from "~/site";

const addresses = new Set([
  ...contentAddresses(),
  ...releases.map(({ version }) => `${releasesPath}/${version}`),
]);

/** Whether the site has a page at this address. Server only. */
export function isPageAddress(path: string): boolean {
  return addresses.has(path);
}
