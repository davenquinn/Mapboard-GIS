import { Tick } from "@blueprintjs/icons";
import h from "./comparisons-table.module.sass";

/** `true` for yes, "partial", or absent for no. */
type Support = boolean | "partial";

interface ComparisonsTableProps {
  apps: string[];
  groups: CapabilityGroup[];
}

interface CapabilityGroup {
  name: string;
  capabilities: Capability[];
}

interface Capability {
  name: string;
  support: Record<string, Support>;
}

/** What each field app can do (`content/data/comparisons.yaml`). */
export function ComparisonsTable({ apps, groups }: ComparisonsTableProps) {
  const header = h("tr", [
    h("td"),
    apps.map((app) => h("th.app", { key: app, scope: "col" }, app)),
  ]);

  return h("div.table-container", [
    h("table.comparisons-table", [
      h("thead", header),
      groups.map((group) =>
        h("tbody", { key: group.name }, [
          h("tr.group", [
            h(
              "th",
              { scope: "rowgroup", colSpan: apps.length + 1 },
              group.name
            ),
          ]),
          group.capabilities.map((capability) =>
            h(CapabilityRow, { key: capability.name, capability, apps })
          ),
        ])
      ),
    ]),
  ]);
}

function CapabilityRow({ capability, apps }) {
  return h("tr", [
    h("th.capability", { scope: "row" }, capability.name),
    apps.map((app) =>
      h(SupportCell, { key: app, support: capability.support[app] })
    ),
  ]);
}

function SupportCell({ support }: { support?: Support }) {
  if (support === "partial") {
    return h("td.partial", { title: "Partial", "aria-label": "Partial" }, "~");
  }
  if (support === true) {
    return h("td.yes", { "aria-label": "Yes" }, h(Tick));
  }
  return h("td.no", { "aria-label": "No" });
}
