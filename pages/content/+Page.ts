import h from "@macrostrat/hyper";
import { useData } from "vike-react/useData";
import { ContentArticle } from "~/content";
import type { ContentPageData } from "~/content/server";

export function Page() {
  const page = useData<ContentPageData>();
  return h(ContentArticle, { page });
}
