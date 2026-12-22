import { AnchorButton } from "@blueprintjs/core";
import h from "@macrostrat/hyper";
import { appStoreURL, testFlightURL } from "~/site";

export function AppStoreButton() {
  return h(
    AnchorButton,
    { href: appStoreURL, size: "large", className: "pz-important-button" },
    "Download on the App Store"
  );
}

export function TestFlightButton() {
  return h(
    AnchorButton,
    { href: testFlightURL, size: "large", className: "pz-important-button" },
    "Get the beta on TestFlight"
  );
}
