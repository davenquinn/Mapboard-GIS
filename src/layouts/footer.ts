import { AnchorButton } from "@blueprintjs/core";
import { usePageTitle } from "@macrostrat/vike-navigation";
import newGithubIssueUrl from "new-github-issue-url";
import {
  aboutLinks,
  guideLinks,
  projectLinks,
  siteName,
  type NavLinkItem,
} from "~/site";
import h from "./footer.module.sass";

export function Footer() {
  // The inner box lays out against the footer's width (a container query)
  return h("footer.footer", [
    h("div.footer-inner", [
      h("a.homepage-link", { href: "/" }, [
        h("img.footer-logo", { src: "/img/mapboard-icon-256.png", alt: "" }),
        h("span.site-name", siteName),
      ]),
      h("nav.footer-nav", { "aria-label": "Site" }, [
        h(LinkList, { title: "User guide", items: guideLinks }),
        h(LinkList, { title: "About", items: aboutLinks }),
        h(LinkList, { title: "Project", items: projectLinks }),
      ]),
    ]),
    h("div.colophon", [
      h("p", [
        "2018–2026, ",
        h("a", { href: "https://davenquinn.com" }, "Daven Quinn"),
        ". ",
        h(Revision),
      ]),
      h(IssueButton),
    ]),
  ]);
}

function LinkList({ title, items }: { title: string; items: NavLinkItem[] }) {
  return h("div.link-list", [
    h("h2.link-list-title", title),
    h("ul", items.map(renderLink)),
  ]);
}

function renderLink({ href, text }: NavLinkItem) {
  return h("li", { key: href }, h("a", { href }, text));
}

/** The version of the site, and the commit it was built from. */
function Revision() {
  return h("span.revision", [
    `Site version ${import.meta.env.VITE_NPM_VERSION} (`,
    h(
      "a",
      { href: import.meta.env.VITE_GITHUB_REV_LINK },
      import.meta.env.VITE_GIT_COMMIT_HASH
    ),
    `, ${import.meta.env.VITE_COMPILE_DATE})`,
  ]);
}

function IssueButton() {
  const pageName = usePageTitle() ?? siteName;
  const href = newGithubIssueUrl({
    user: "davenquinn",
    repo: "Mapboard-GIS",
    title: `Issue with "${pageName}" page`,
    labels: ["documentation"],
  });
  return h(
    AnchorButton,
    {
      href,
      target: "_blank",
      icon: "issue",
      variant: "minimal",
      size: "small",
    },
    "Report a problem with this page"
  );
}
