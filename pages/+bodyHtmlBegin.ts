/** Applies the theme's classes before the first paint. `DarkModeProvider` does
 * the same after hydration; without this script, a page loaded in dark mode
 * would flash light first.
 *
 * Keep it in step with `DarkModeProvider` (@macrostrat/ui-components): the same
 * storage key, JSON shape and class names. */
function applyThemeBeforePaint() {
  let dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  try {
    const stored = JSON.parse(
      window.localStorage.getItem("ui-dark-mode") ?? "null"
    );
    if (stored != null && !stored.isAutoset) dark = !!stored.isEnabled;
  } catch {
    // Unreadable storage: follow the system
  }
  let classes = ["bp6-light", "light-mode"];
  if (dark) classes = ["dark-mode", "bp6-dark"];
  document.body.classList.add(...classes);
}

export default `<script>(${applyThemeBeforePaint.toString()})()</script>`;
