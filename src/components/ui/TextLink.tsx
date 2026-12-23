import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";

interface TextLinkProps {
  children: ReactNode;
  to?: string;
  href?: string;
  className?: string;
}

/**
 * Text link with a hand-drawn underline. Internal routes use the router. External
 * links open in a new tab with safe rel attributes and an announced hint for screen readers.
 */
export function TextLink({ to, href, children, className }: TextLinkProps) {
  const classes = cn("hand-underline font-semibold", className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  const isExternal = Boolean(href && /^https?:\/\//.test(href));
  return (
    <a
      href={href}
      className={classes}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
