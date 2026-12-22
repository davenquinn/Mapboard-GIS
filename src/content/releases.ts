/** The iOS app's release notes, from `iOS-releases/`. Server only.
 *
 * `versions.json` is generated from the notes by `yarn prepare:changelog`. The
 * app bundles the same file, so its shape is a contract with the app. */
import versions from "../../iOS-releases/versions.json";
import { renderMarkdown } from "./server";

export interface Release {
  version: string;
  /** The major version it belongs to. */
  series: string;
  dateText?: string;
  prerelease: boolean;
  /** One line, or several. */
  summary: string[];
}

export interface ReleaseSeries {
  series: string;
  releases: Release[];
}

const modules = import.meta.glob("/iOS-releases/version-*.md");

/** All releases, newest first. */
export const releases: Release[] = versions.map(({ metadata }: any) => ({
  version: metadata.version,
  series: metadata.version.split(".")[0],
  dateText: metadata.dateText ?? null,
  prerelease: metadata.pre ?? false,
  summary: [metadata.inBrief ?? []].flat(),
}));

export function releasesBySeries(): ReleaseSeries[] {
  const names = [...new Set(releases.map((release) => release.series))];
  return names.map((series) => ({
    series,
    releases: releases.filter((release) => release.series === series),
  }));
}

export async function renderReleaseNotes(
  version: string
): Promise<string | null> {
  const load = modules[`/iOS-releases/version-${version}.md`];
  if (load == null) return null;
  return renderMarkdown(await load());
}
