"use client";
import { usePathname } from "next/navigation";
import TransitionLink from "../TransitionLink/TransitionLink";
import styles from "./styles.module.css";
import ScrambleText from "../ScrambleText/ScrambleText";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/work", label: "WORK" },
  { href: "/contact", label: "Let's talk" },
];

export default function NavBar() {
  const pathname = usePathname() || "/";
  const mainLinks = navLinks.filter((link) => link.href !== "/contact");
  const contactLink = navLinks.find((link) => link.href === "/contact");

  const linkClass = (href: string, extraClass = "", activeClassName = "") => {
    const isActive =
      pathname === href || (pathname.startsWith(href) && href !== "/");

    const activeClass =
      isActive && activeClassName ? ` ${activeClassName}` : "";
    const extra = extraClass ? ` ${extraClass}` : "";

    return `${styles.navLink}${activeClass}${extra}`;
  };

  return (
    <nav className={styles.mainNav}>
      <div className={styles.navList}>
        {mainLinks.map((link) => (
          <TransitionLink
            key={link.label}
            href={link.href}
            className={linkClass(link.href, "", styles.activeNavLink)}
          >
            <ScrambleText text={link.label} />
          </TransitionLink>
        ))}
      </div>
      {contactLink && (
        <TransitionLink
          key={contactLink.label}
          href={contactLink.href}
          className={linkClass(contactLink.href, styles.contactLink)}
        >
          <ScrambleText text={contactLink.label} />
        </TransitionLink>
      )}
    </nav>
  );
}
