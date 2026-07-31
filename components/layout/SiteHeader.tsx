"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { siteContent } from "@/content/site";
import { emitAnalyticsEvent } from "@/lib/analytics";

import styles from "./SiteHeader.module.css";

function isCurrentPath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function toggleMenu() {
    setIsMenuOpen((open) => {
      if (!open) {
        emitAnalyticsEvent("menu_open", { location: "header" });
      }

      return !open;
    });
  }

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const backgroundElements = [
      document.getElementById("main-content"),
      document.querySelector<HTMLElement>("body > footer"),
    ].filter((element): element is HTMLElement => element !== null);

    const backgroundState = backgroundElements.map((element) => ({
      element,
      inert: element.getAttribute("inert"),
      ariaHidden: element.getAttribute("aria-hidden"),
    }));

    backgroundElements.forEach((element) => {
      element.setAttribute("inert", "");
      element.setAttribute("aria-hidden", "true");
    });

    const panel = panelRef.current;
    const firstLink = panel?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const panelLinks = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>("a[href], button"),
      );
      const focusable = toggleRef.current
        ? [toggleRef.current, ...panelLinks]
        : panelLinks;
      const first = focusable[0];
      const last = focusable.at(-1);

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      backgroundState.forEach(({ element, inert, ariaHidden }) => {
        if (inert === null) {
          element.removeAttribute("inert");
        } else {
          element.setAttribute("inert", inert);
        }

        if (ariaHidden === null) {
          element.removeAttribute("aria-hidden");
        } else {
          element.setAttribute("aria-hidden", ariaHidden);
        }
      });
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link
          className={styles.brand}
          href="/"
          prefetch={false}
        >
          <span className={styles.wordmark}>{siteContent.brand.name}</span>
          <span className={styles.descriptor}>
            {siteContent.brand.descriptor}
          </span>
          <span className={styles.visuallyHidden}>Home</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Navigazione principale">
          {siteContent.navigation.map((item) => (
            <Link
              className={styles.navLink}
              href={item.href}
              key={item.href}
              prefetch={false}
              aria-current={
                isCurrentPath(pathname, item.href) ? "page" : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          className={styles.desktopCta}
          href={siteContent.primaryCta.href}
          prefetch={false}
        >
          {siteContent.primaryCta.label}
        </Link>

        <button
          className={styles.menuToggle}
          type="button"
          ref={toggleRef}
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          {isMenuOpen ? "Chiudi" : "Menu"}
        </button>
      </div>

      <div
        className={styles.mobilePanel}
        id="mobile-navigation"
        ref={panelRef}
        hidden={!isMenuOpen}
      >
        <nav className={styles.mobileNav}>
          {siteContent.navigation.map((item) => (
            <Link
              className={styles.mobileLink}
              href={item.href}
              key={item.href}
              prefetch={false}
              onClick={() => setIsMenuOpen(false)}
              aria-current={
                isCurrentPath(pathname, item.href) ? "page" : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.mobileActions}>
          <Link
            className={styles.mobileCta}
            href={siteContent.primaryCta.href}
            prefetch={false}
            onClick={() => setIsMenuOpen(false)}
          >
            {siteContent.primaryCta.label}
          </Link>
          <p>{siteContent.territory}</p>
        </div>
      </div>
    </header>
  );
}
