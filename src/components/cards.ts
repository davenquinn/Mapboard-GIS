import type { ReactNode } from "react";
import h from "./cards.module.sass";

interface LinkCardProps {
  href: string;
  title: ReactNode;
  children?: ReactNode;
}

/** A block that leads somewhere. */
export function LinkCard({ href, title, children }: LinkCardProps) {
  return h("a.link-card", { href }, [h("h3.card-title", title), children]);
}
