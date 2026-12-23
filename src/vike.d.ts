import type { PageInfoConfig, RouteCrumb } from "@macrostrat/vike-navigation";

// The settings that `@macrostrat/vike-navigation` adds
declare global {
  namespace Vike {
    interface Config {
      pageInfo?: PageInfoConfig | `import:${string}`;
    }
    interface PageContext {
      breadcrumbs?: RouteCrumb[];
    }
  }
}
