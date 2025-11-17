"use client";

import Link, { LinkProps } from "next/link";
import { MouseEvent, ReactNode } from "react";
import { usePageTransition } from "../PageTransition/PageTransition";
import { usePathname } from "next/navigation";

type TransitionLinkProps = LinkProps & {
  children: ReactNode;
  className?: string;
};

export default function TransitionLink({
  href,
  children,
  className,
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
    startTransition(href);
  };

  return (
    <Link href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
