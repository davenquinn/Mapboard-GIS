import type { Config } from "vike/types";

/** Every markdown page in `content/`, at the address its path gives it. */
export default {
  // Pages with a route of their own take precedence over a glob.
  route: "/*",
  pageInfo: "import:./pageInfo:pageInfo",
} satisfies Config;
