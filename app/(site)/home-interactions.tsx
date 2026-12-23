"use client";

import Link from "next/link";
import Spill from "@/components/Spill";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import styles from "./home.module.css";

const desktopMotion = "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function HomeMotion({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = main.current;
    if (!root) return;

    const rollHeroCta = (event: MouseEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!(event.target instanceof Element)) return;

      const cta = event.target.closest<HTMLElement>(".hero-ctas .spill");
      if (!cta || !root.contains(cta)) return;

      cta.classList.add("roll");
      window.setTimeout(() => cta.classList.remove("roll"), 600);
    };

    root.addEventListener("click", rollHeroCta);
    return () => root.removeEventListener("click", rollHeroCta);
  }, []);

  useEffect(() => {
    const root = main.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const media = window.matchMedia(desktopMotion);
    let observer: IntersectionObserver | undefined;

    const clearPending = () => {
      root.querySelectorAll<HTMLElement>("[data-home-motion='pending']").forEach((target) => {
        delete target.dataset.homeMotion;
      });
    };

    const syncMotion = () => {
      if (!media.matches) {
        if (observer) {
          observer.disconnect();
          observer = undefined;
          clearPending();
        }
        return;
      }

      observer?.disconnect();
      const targets = root.querySelectorAll<HTMLElement>("[data-home-reveal]:not([data-home-motion='complete'])");

      observer = new IntersectionObserver((entries, currentObserver) => {
        if (!media.matches || observer !== currentObserver) return;
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;
          target.dataset.homeMotion = "complete";
          currentObserver.unobserve(target);
        }
      }, { threshold: 0.14, rootMargin: "0px 0px -5% 0px" });

      targets.forEach((target) => {
        // Leave content already visible at hydration in place.
        if (target.getBoundingClientRect().top < window.innerHeight && !target.hasAttribute("data-home-timeline")) {
          target.dataset.homeMotion = "complete";
          return;
        }
        target.dataset.homeMotion = "pending";
        observer?.observe(target);
      });
    };

    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => {
      media.removeEventListener("change", syncMotion);
      observer?.disconnect();
      if (observer) clearPending();
    };
  }, []);

  return <main ref={main} className={styles.home}>{children}</main>;
}

export function Reveal({
  children,
  className = "",
  direction = "up",
  delay,
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "image" | "heading";
  delay?: number;
}) {
  const directionClass = {
    up: "",
    image: styles.revealImage,
    heading: styles.revealHeading,
  }[direction];

  return (
    <div
      data-home-reveal=""
      className={`${styles.reveal} ${directionClass} ${className}`}
      style={delay ? { "--reveal-delay": `${delay}ms` } as CSSProperties : undefined}
    >
      {children}
    </div>
  );
}

export interface AccordionItem {
  id: string;
  title: string;
  kicker?: string;
  content: ReactNode;
}

export function AccordionList({
  items,
  initialOpen = null,
  variant = "faq",
}: {
  items: AccordionItem[];
  initialOpen?: number | null;
  variant?: "problem" | "faq";
}) {
  const [open, setOpen] = useState<number | null>(initialOpen);

  return (
    <div className={variant === "problem" ? styles.problemList : styles.faqList}>
      {items.map((item, index) => {
        const expanded = open === index;
        const buttonId = `${variant}-${item.id}-button`;
        const panelId = `${variant}-${item.id}-panel`;

        return (
          <article
            key={item.id}
            className={`${styles.accordionItem} ${expanded ? styles.accordionOpen : ""}`}
          >
            <button
              type="button"
              id={buttonId}
              className={styles.accordionButton}
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpen(expanded ? null : index)}
            >
              {item.kicker && <span className={styles.accordionKicker}>{item.kicker}</span>}
              <span className={styles.accordionTitle}>{item.title}</span>
              <span className={styles.plus} aria-hidden="true" />
            </button>
            <div
              id={panelId}
              className={styles.accordionPanel}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!expanded}
              inert={!expanded}
            >
              <div>{item.content}</div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export interface ServiceTab {
  id: string;
  title: string;
  group: number;
  panel: ReactNode;
}

export function ServiceExplorer({
  groups,
  items,
}: {
  groups: string[];
  items: ServiceTab[];
}) {
  const [{ active, panelOrder }, setSelection] = useState<{
    active: string | null;
    panelOrder: string[];
  }>({ active: items[0]?.id ?? null, panelOrder: [] });
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const syncIndicator = useRef<() => void>(null);

  useEffect(() => {
    const serviceList = list.current;
    if (!serviceList) return;

    const media = window.matchMedia(desktopMotion);
    const wideLayout = window.matchMedia("(min-width: 900px)");
    let resizeObserver: ResizeObserver | undefined;

    function restoreSelection() {
      if (!wideLayout.matches || !items[0]) return;
      setSelection((current) => current.active ? current : { active: items[0].id, panelOrder: [] });
    }

    const updateIndicator = () => {
      const selected = serviceList.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!selected) return;

      serviceList.style.setProperty("--indicator-top", `${selected.offsetTop + 12}px`);
      serviceList.style.setProperty("--indicator-height", String(selected.offsetHeight - 24));
      serviceList.setAttribute("data-indicator-ready", "");
    };

    const syncMotion = () => {
      resizeObserver?.disconnect();
      resizeObserver = undefined;
      syncIndicator.current = null;
      serviceList.removeAttribute("data-indicator-ready");
      if (!media.matches) return;

      syncIndicator.current = updateIndicator;
      updateIndicator();
      if (!("ResizeObserver" in window)) return;

      const observer = new ResizeObserver(updateIndicator);
      resizeObserver = observer;
      observer.observe(serviceList);
      buttons.current.forEach((button) => { if (button) observer.observe(button); });
    };

    syncMotion();
    media.addEventListener("change", syncMotion);
    wideLayout.addEventListener("change", restoreSelection);
    return () => {
      media.removeEventListener("change", syncMotion);
      wideLayout.removeEventListener("change", restoreSelection);
      resizeObserver?.disconnect();
      syncIndicator.current = null;
      serviceList.removeAttribute("data-indicator-ready");
    };
  }, [items]);

  useLayoutEffect(() => {
    syncIndicator.current?.();
  }, [active]);

  function select(index: number, focus = false) {
    const item = items[index];
    if (!item) return;
    const compact = window.matchMedia("(max-width: 899px)").matches;
    const animate = !compact && window.matchMedia(desktopMotion).matches;
    setSelection((current) => {
      const next = compact && !focus && current.active === item.id ? null : item.id;
      if (next === current.active) return current;
      // Keep the most recent outgoing visual above older panels while their transitions finish.
      const order = current.panelOrder.length || !current.active ? current.panelOrder : [current.active];
      return {
        active: next,
        panelOrder: animate ? [item.id, ...order.filter((id) => id !== item.id)] : [],
      };
    });
    if (focus) buttons.current[index]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % items.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index + items.length - 1) % items.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = items.length - 1;
    }

    if (next !== null) {
      event.preventDefault();
      select(next, true);
    }
  }

  return (
    <div className={styles.serviceExplorer}>
      <div ref={list} className={styles.serviceList} role="tablist" aria-label="Services" aria-orientation="vertical">
        <span className={styles.serviceIndicator} aria-hidden="true" />
        {groups.map((group, groupIndex) => (
          <section className={styles.serviceGroup} key={group} role="group" aria-label={group}>
            <h3 className={styles.serviceGroupTitle}>{group}</h3>
            {items.map((item, index) => {
              if (item.group !== groupIndex) return null;
              const selected = active === item.id;

              return (
                <button
                  ref={(node) => {
                    buttons.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`service-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`service-panel-${item.id}`}
                  tabIndex={selected || (active === null && index === 0) ? 0 : -1}
                  className={styles.serviceButton}
                  key={item.id}
                  onClick={() => select(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  <span className={styles.serviceNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.serviceName}>{item.title}</span>
                  <span className={styles.serviceArrow} aria-hidden="true">↗</span>
                </button>
              );
            })}
          </section>
        ))}
      </div>
      <div className={styles.servicePanels}>
        {items.map((item) => {
          const selected = active === item.id;
          const layer = panelOrder.indexOf(item.id);
          return (
            <div
              id={`service-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`service-tab-${item.id}`}
              aria-hidden={!selected}
              inert={!selected}
              className={`${styles.servicePanel} ${selected ? styles.servicePanelActive : ""}`}
              style={layer < 0 ? undefined : { "--service-layer": panelOrder.length - layer } as CSSProperties}
              key={item.id}
            >
              {item.panel}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export interface IndustryOption {
  title: string;
  challenge: string;
  visual: ReactNode;
  services: { title: string; href: string }[];
  solution: string;
  benefit: string;
}

export function IndustryExplorer({ items }: { items: IndustryOption[] }) {
  const [selected, setSelected] = useState(0);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const cardRail = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef<number | null>(null);
  const userScrolling = useRef(false);
  const active = items[selected];

  function choose(index: number, instant = false) {
    userScrolling.current = false;
    setSelected(index);

    const rail = cardRail.current;
    const card = cards.current[index];
    if (!rail || !card || rail.scrollWidth <= rail.clientWidth) return;

    const railBounds = rail.getBoundingClientRect();
    const cardBounds = card.getBoundingClientRect();
    const offset = cardBounds.left + cardBounds.width / 2 - railBounds.left - rail.clientWidth / 2;

    rail.scrollTo({
      left: rail.scrollLeft + offset,
      behavior: !instant && window.matchMedia(desktopMotion).matches ? "smooth" : "instant",
    });
  }

  function syncSelectionFromScroll() {
    const rail = cardRail.current;
    if (!rail || !userScrolling.current) return;

    const maxScroll = rail.scrollWidth - rail.clientWidth;
    if (rail.scrollLeft <= 1 || rail.scrollLeft >= maxScroll - 1) {
      setSelected(rail.scrollLeft <= 1 ? 0 : items.length - 1);
      return;
    }

    const railBounds = rail.getBoundingClientRect();
    const railCenter = railBounds.left + railBounds.width / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    cards.current.forEach((card, index) => {
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - railCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setSelected((current) => current === nearestIndex ? current : nearestIndex);
  }

  function handleCardScroll() {
    // Intermediate positions from a control-driven scroll must not replace its selection.
    if (!userScrolling.current || scrollFrame.current !== null) return;
    scrollFrame.current = window.requestAnimationFrame(() => {
      scrollFrame.current = null;
      syncSelectionFromScroll();
    });
  }

  useEffect(() => () => {
    if (scrollFrame.current !== null) {
      window.cancelAnimationFrame(scrollFrame.current);
    }
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const next = (index + direction + items.length) % items.length;
      choose(next);
      cards.current[next]?.focus({ preventScroll: true });
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const next = event.key === "Home" ? 0 : items.length - 1;
      choose(next);
      cards.current[next]?.focus({ preventScroll: true });
    }
  }

  return (
    <>
      <div
        ref={cardRail}
        className={styles.industryCards}
        role="listbox"
        aria-label="Industries"
        onPointerDown={(event) => {
          if (event.pointerType === "touch") userScrolling.current = true;
        }}
        onWheel={(event) => {
          if (event.deltaX || event.shiftKey) userScrolling.current = true;
        }}
        onScroll={handleCardScroll}
      >
        {items.map((item, index) => (
          <button
            key={item.title}
            ref={(node) => {
              cards.current[index] = node;
            }}
            type="button"
            role="option"
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            className={`${styles.industryCard} ${selected === index ? styles.industryCardActive : ""}`}
            style={{ "--card-rotation": `${[-4, 3, -2, 4, -3, 2][index]}deg` } as CSSProperties}
            onClick={() => choose(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {item.visual}
            <span className={styles.industryNumber}>{String(index + 1).padStart(2, "0")}</span>
            <span className={styles.industryTitle}>{item.title}</span>
          </button>
        ))}
      </div>

      {active && items.length > 1 && (
        <div className={styles.industryControls}>
          <button
            type="button"
            className={styles.industryControlButton}
            aria-label="Previous industry"
            onClick={() => choose((selected + items.length - 1) % items.length)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <label className={styles.industryProgress}>
            <span>EXPLORE INDUSTRIES</span>
            <span className={styles.industrySlider}>
              <input
                type="range"
                min={0}
                max={items.length - 1}
                step={1}
                value={selected}
                aria-valuetext={`Industry ${selected + 1} of ${items.length}: ${active.title}`}
                onChange={(event) => choose(event.currentTarget.valueAsNumber, event.currentTarget.matches(":active"))}
              />
              <span className={styles.industryTrack} aria-hidden="true">
                <span
                  className={styles.industryCursor}
                  style={{ "--industry-offset": `${selected / (items.length - 1) * 100}%` } as CSSProperties}
                />
              </span>
            </span>
          </label>
          <div className={styles.industryIndicator} aria-live="polite">
            <span>{String(selected + 1).padStart(2, "0")}</span>
            <span>/ {String(items.length).padStart(2, "0")}</span>
            <b>{active.title}</b>
          </div>
          <button
            type="button"
            className={styles.industryControlButton}
            aria-label="Next industry"
            onClick={() => choose((selected + 1) % items.length)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}

      {active && (
        <div className={styles.industryDetails} aria-live="polite">
          {items.map((item, index) => {
            const current = index === selected;
            return (
              <div
                key={item.title}
                className={`${styles.industryDetailPanel} ${current ? styles.industryDetailPanelActive : ""}`}
                aria-hidden={!current}
                inert={!current}
              >
                <div>
                  <h3 className={styles.detailEyebrow}>Typical challenge</h3>
                  <p className={styles.industryChallenge}>{item.challenge}</p>
                  <h3 className={`${styles.detailEyebrow} ${styles.detailServices}`}>Relevant services</h3>
                  <div className={styles.serviceChips}>
                    {item.services.map((service) => (
                      <Link href={service.href} key={service.title} prefetch={current ? undefined : false}>
                        {service.title} <span aria-hidden="true">↗</span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className={styles.detailEyebrow}>Integrated solution</h3>
                  <p>{item.solution}</p>
                  <h3 className={`${styles.detailEyebrow} ${styles.detailServices}`}>Intended benefit</h3>
                  <p>{item.benefit}</p>
                  <p className={styles.illustrativeNote}>Illustrative example. Not client work.</p>
                  <Spill href="/contact" variant="coral" className={styles.industrySpill} prefetch={current ? undefined : false}>
                    Book a consultation
                  </Spill>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
