import { releases } from "~/content/releases";
import { releasesPath } from "~/site";

export function onBeforePrerenderStart(): string[] {
  return releases.map(({ version }) => `${releasesPath}/${version}`);
}
