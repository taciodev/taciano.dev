"use client";

import Link from "next/link";
import { useState, type MouseEvent, type ReactNode } from "react";
import { usePageTransition } from "@/hooks/usePageTransition";
import { navItems, sectionIds } from "@/lib/content";
import { homeSection, routes } from "@/lib/routes";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

type LinkClickHandler = (e: MouseEvent<HTMLAnchorElement>, href: string) => void;

type Props = {
  /** Page being rendered: on `home`, section links are in-page anchors. */
  current: "home" | "resume";
};

/** Sticky top bar with logo, section links, resume button and mobile menu. */
export function SiteHeader({ current }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigateWithTransition = usePageTransition();
  const isHome = current === "home";

  const handleSectionClick: LinkClickHandler = (e, href) => {
    setMenuOpen(false);
    if (!isHome) navigateWithTransition(e, href);
  };

  return (
    <header className={styles.header} data-no-print>
      <div className={styles.row} data-open={menuOpen || undefined}>
        <SectionLink id={sectionIds.hero} inPage={isHome} onClick={handleSectionClick} className={styles.logo}>
          <Logo />
        </SectionLink>

        <nav className={styles.links} aria-label="Seções">
          {navItems.map(({ id, label }) => (
            <SectionLink key={id} id={id} inPage={isHome} onClick={handleSectionClick}>
              {label}
            </SectionLink>
          ))}
        </nav>

        {isHome ? (
          <Link
            href={routes.resume}
            className={styles.resume}
            onClick={(e) => navigateWithTransition(e, routes.resume)}
          >
            currículo
          </Link>
        ) : (
          <Link href={routes.resume} className={styles.resume} aria-current="page">
            currículo
          </Link>
        )}

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

type SectionLinkProps = {
  id: string;
  /** Plain `#id` anchor when already on the home page; `/#id` route link otherwise. */
  inPage: boolean;
  onClick: LinkClickHandler;
  className?: string;
  children: ReactNode;
};

function SectionLink({ id, inPage, onClick, className, children }: SectionLinkProps) {
  const href = inPage ? `#${id}` : homeSection(id);
  const LinkTag = inPage ? "a" : Link;
  return (
    <LinkTag href={href} className={className} onClick={(e: MouseEvent<HTMLAnchorElement>) => onClick(e, href)}>
      {children}
    </LinkTag>
  );
}
