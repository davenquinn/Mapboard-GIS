import type { PageContext } from "vike/types";
import { siteName } from "~/site";

export default function title({ data }: PageContext): string {
  const { title } = (data ?? {}) as { title?: string };
  if (title == null || title === siteName) return siteName;
  return `${title} – ${siteName}`;
}
