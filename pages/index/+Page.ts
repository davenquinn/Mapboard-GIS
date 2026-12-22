import { useData } from "vike-react/useData";
import { Prose } from "~/content";
import type { ContentPageData } from "~/content/server";
import { HomePage } from "~/layouts";
import h from "@macrostrat/hyper";

export function Page() {
  const { html } = useData<ContentPageData>();
  return h(HomePage, h(Prose, { html }));
}
