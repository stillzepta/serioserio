"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import styles from "@/components/site-chrome.module.css";
import { HOME_SERVICES, SERVICE_GROUPS } from "@/components/home/data";
import { SITE } from "@/lib/config";

export default function Nav() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menusOpen = servicesOpen || mobileOpen;

  useEffect(() => {
    if (!menusOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menusOpen]);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 981px)");
    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setMobileOpen(false);
      } else {
        setServicesOpen(false);
      }
    }

    breakpoint.addEventListener("change", handleBreakpointChange);
    return () => breakpoint.removeEventListener("change", handleBreakpointChange);
  }, []);

  function closeMenus() {
    setServicesOpen(false);
    setMobileOpen(false);
  }

  return (
    <header id="top" className={styles.navShell} ref={header}>
      <div className={styles.navInner}>
        <Link href="/" prefetch={false} className={styles.brand} onClick={closeMenus} aria-label="Serio Social home">
          <Logo size={34} className={styles.brandMark} />
          <span className={styles.wordmark}>
            {SITE.name}<span>.</span>{SITE.nameAccent}
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          <Link href="/" prefetch={false} className={styles.navLink}>Home</Link>
          <button
            type="button"
            className={styles.servicesToggle}
            aria-expanded={servicesOpen}
            aria-controls="services-mega"
            aria-haspopup="true"
            onClick={() => setServicesOpen((open) => !open)}
          >
            Services <span aria-hidden="true">⌄</span>
          </button>
          <Link href="/#solutions" className={styles.navLink}>Business solutions</Link>
          <Link href="/about" className={styles.navLink}>About</Link>
          <Link href="/blog" className={styles.navLink}>Insights</Link>
        </nav>

        <Link href="/contact" className={styles.navCta}>
          Let’s grow <span aria-hidden="true">↗</span>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          onClick={() => {
            setMobileOpen((open) => !open);
            setServicesOpen(false);
          }}
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="services-mega"
        className={`${styles.megaMenu} ${servicesOpen ? styles.menuVisible : ""}`}
        aria-hidden={!servicesOpen}
        inert={!servicesOpen}
      >
          <div className={styles.megaInner}>
            {SERVICE_GROUPS.map((group, groupIndex) => (
              <section className={styles.megaGroup} key={group}>
                <h2>{group}</h2>
                <div className={styles.megaLinks}>
                  {HOME_SERVICES.filter((service) => service.group === groupIndex).map((service) => (
                    <Link
                      key={service.id}
                      href={service.route}
                      className={styles.megaLink}
                      onClick={closeMenus}
                    >
                      {service.title}
                      <small aria-hidden="true">↗</small>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`${styles.mobilePanel} ${mobileOpen ? styles.mobilePanelOpen : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
          <Link href="/" className={styles.mobileNavLink} onClick={closeMenus}>Home</Link>
          {SERVICE_GROUPS.map((group, groupIndex) => (
            <details className={styles.mobileGroup} key={group}>
              <summary>{group}</summary>
              {HOME_SERVICES.filter((service) => service.group === groupIndex).map((service) => (
                <Link
                  key={service.id}
                  href={service.route}
                  onClick={closeMenus}
                >
                  {service.title}
                </Link>
              ))}
            </details>
          ))}
          <Link href="/#solutions" className={styles.mobileNavLink} onClick={closeMenus}>
            Business solutions
          </Link>
          <Link href="/about" className={styles.mobileNavLink} onClick={closeMenus}>About</Link>
          <Link href="/blog" className={styles.mobileNavLink} onClick={closeMenus}>Insights</Link>
          <Link href="/contact" className={styles.mobileCta} onClick={closeMenus}>
            Let’s grow <span aria-hidden="true">↗</span>
          </Link>
      </nav>
    </header>
  );
}
