import { AnchorButton, NonIdealState } from "@blueprintjs/core";
import h from "@macrostrat/hyper";
import { usePageContext } from "vike-react/usePageContext";
import { ContentPage } from "~/layouts";

export function Page() {
  const { is404, abortReason } = usePageContext();
  let title = "Something went wrong";
  let description = "This page couldn't be shown.";
  if (is404) {
    title = "Page not found";
    description = "There is no page at this address.";
  }
  if (typeof abortReason === "string") description = abortReason;

  return h(
    ContentPage,
    h(NonIdealState, {
      title,
      description,
      icon: "map",
      action: h(AnchorButton, { icon: "home", href: "/" }, "Go home"),
    })
  );
}
