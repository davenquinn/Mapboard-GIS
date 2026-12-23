/** Google Analytics, when the build has a `VITE_GA_TRACKING_ID`. */
import h from "@macrostrat/hyper";

const trackingID: string = import.meta.env.VITE_GA_TRACKING_ID;
const isEnabled = trackingID != null && trackingID !== "";

export function AnalyticsScripts() {
  if (!isEnabled) return null;
  return h([
    h("script", {
      async: true,
      src: `https://www.googletagmanager.com/gtag/js?id=${trackingID}`,
    }),
    h("script", {
      dangerouslySetInnerHTML: {
        __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag("js", new Date());
gtag("config", "${trackingID}", { page_path: window.location.pathname });`,
      },
    }),
  ]);
}

/** Report a navigation that didn't load a new document. */
export function trackPageView(path: string) {
  if (!isEnabled) return;
  (window as any).gtag?.("config", trackingID, { page_path: path });
}
