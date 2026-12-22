import type { PageContextServer } from "vike/types";
import { render } from "vike/abort";
import { releases, renderReleaseNotes } from "~/content/releases";
import { getContentPage } from "~/content/server";
import { releasesPath } from "~/site";

export type ReleasePageData = Awaited<ReturnType<typeof data>>;

export async function data(pageContext: PageContextServer) {
  const { version } = pageContext.routeParams;
  const position = releases.findIndex((release) => release.version === version);
  const html = await renderReleaseNotes(version);
  if (position === -1 || html == null) {
    throw render(404, `There is no release ${version}.`);
  }
  const { crumbs } = await getContentPage(releasesPath);
  return {
    title: `Version ${version}`,
    release: releases[position],
    html,
    crumbs,
    // Newest first, so the next release comes earlier in the list.
    previous: releaseLink(releases[position + 1]),
    next: releaseLink(releases[position - 1]),
  };
}

function releaseLink(release) {
  if (release == null) return null;
  const { version } = release;
  return { href: `${releasesPath}/${version}`, label: `Version ${version}` };
}
