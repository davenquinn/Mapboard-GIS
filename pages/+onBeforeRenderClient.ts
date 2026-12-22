import { FocusStyleManager } from "@blueprintjs/core";
import { loadAllBlueprintIcons } from "~/utils/blueprint-icons";

/** Icons must be registered before hydration, so that the client renders the
 * same SVG paths as the server did. */
export async function onBeforeRenderClient() {
  FocusStyleManager.onlyShowFocusOnTabs();
  await loadAllBlueprintIcons();
}
