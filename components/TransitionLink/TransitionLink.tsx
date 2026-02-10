"use client";

import Link, { LinkProps } from "next/link";
import { MouseEvent, ReactNode } from "react";
import { usePageTransition } from "../PageTransition/PageTransition";
import { usePathname } from "next/navigation";

type TransitionLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
  beforeTransition?: () => void;
  delayMs?: number;
};

export default function TransitionLink({
  href,
  children,
  className,
  beforeTransition,
  delayMs = 0,
  ...rest
}: TransitionLinkProps) {
  const pathname = usePathname();
  const { startTransition } = usePageTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (typeof href === "object") {
      return;
    }

    if (pathname === href) {
      return;
    }

    event.preventDefault();
    beforeTransition?.();
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("page-transition-start", { detail: { href } }),
      );
    }
    if (delayMs > 0) {
      window.setTimeout(() => startTransition(href), delayMs);
      return;
    }
    startTransition(href);
  };

  return (
    <Link href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
