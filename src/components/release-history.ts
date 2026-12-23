import { Tag } from "@blueprintjs/core";
import type { Release, ReleaseSeries } from "~/content/releases";
import { releasesPath } from "~/site";
import h from "./release-history.module.sass";

/** Every release, grouped by major version. */
export function ReleaseHistory({ series }: { series: ReleaseSeries[] }) {
  return h("div.release-history", series.map(renderSeries));
}

function renderSeries({ series, releases }: ReleaseSeries) {
  return h("section.series", { key: series }, [
    h("h2", { id: `version-${series}` }, `Version ${series}`),
    releases.map((release) =>
      h(ReleaseSummary, { key: release.version, release })
    ),
  ]);
}

function ReleaseSummary({ release }: { release: Release }) {
  const { version, summary } = release;
  return h("section.release", { id: `v${version}` }, [
    h("div.release-identity", [
      h("h3", h("a", { href: `${releasesPath}/${version}` }, version)),
      h(ReleaseDate, { release }),
    ]),
    h("div.release-summary", [
      h(ReleaseTag, { release }),
      h(SummaryText, { summary }),
    ]),
  ]);
}

function SummaryText({ summary }: { summary: string[] }) {
  if (summary.length === 0) return null;
  if (summary.length === 1) return h("p", summary[0]);
  return h(
    "ul",
    summary.map((line, i) => h("li", { key: i }, line))
  );
}

export function ReleaseDate({ release }: { release: Release }) {
  if (release.dateText == null) return null;
  return h("span.release-date", release.dateText);
}

/** A mark for releases that only testers received. */
export function ReleaseTag({ release }: { release: Release }) {
  if (!release.prerelease) return null;
  return h(Tag, { minimal: true, intent: "warning" }, "Pre-release");
}
