/** Components that prose can place with a comment on a line of its own:
 *
 *   <!-- slot: ComparisonsTable -->
 *
 * They are rendered to static HTML, so nothing here may depend on hydration. */
import type { ComponentType } from "react";
import { AppStoreButton, TestFlightButton } from "~/components/app-buttons";
import { ComparisonsTable } from "~/components/comparisons-table";
import { ReleaseHistory } from "~/components/release-history";
import { readDataFile } from "./data-files";
import { releasesBySeries } from "./releases";
import h from "@macrostrat/hyper";

export const slots: Record<string, ComponentType> = {
  AppStoreButton,
  TestFlightButton,
  ComparisonsTable: () => h(ComparisonsTable, readDataFile("comparisons")),
  ReleaseHistory: () => h(ReleaseHistory, { series: releasesBySeries() }),
};
