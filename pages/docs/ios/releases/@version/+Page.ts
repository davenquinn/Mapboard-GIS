import h from "@macrostrat/hyper";
import { useData } from "vike-react/useData";
import { ReleaseDate, ReleaseTag } from "~/components/release-history";
import { PageTurner, Prose } from "~/content";
import { ContentPage } from "~/layouts";
import type { ReleasePageData } from "./+data";

export function Page() {
  const { release, html, previous, next } = useData<ReleasePageData>();
  return h(ContentPage, [
    h("p", [h(ReleaseDate, { release }), " ", h(ReleaseTag, { release })]),
    h(Prose, { html }),
    h(PageTurner, { previous, next }),
  ]);
}
