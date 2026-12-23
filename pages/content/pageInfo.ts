import type { ContentPageData } from "~/content/server";

/** Breadcrumb labels come from the pages' frontmatter. */
export function pageInfo(ctx: any) {
  const { title, crumbs = {} } = (ctx.data ?? {}) as Partial<ContentPageData>;
  return {
    title,
    name(slug: string) {
      const href = Object.keys(crumbs).find((key) => key.endsWith("/" + slug));
      return crumbs[href] ?? slug;
    },
  };
}
