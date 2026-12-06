"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import styles from "./home.module.css";

export function Reveal({
  children,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "image" | "heading" | "flow";
}) {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = element.current;
    if (!node) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      node.classList.add(styles.visible);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add(styles.visible);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const directionClass = {
    up: "",
    left: styles.revealLeft,
    image: styles.revealImage,
    heading: styles.revealHeading,
    flow: styles.revealFlow,
  }[direction];

  return (
    <div ref={element} className={`${styles.reveal} ${directionClass} ${className}`}>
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
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function select(index: number, focus = false) {
    const item = items[index];
    if (!item) return;
    const compact = window.matchMedia("(max-width: 899px)").matches;
    setActive((current) => compact && current === item.id ? null : item.id);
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
      <div className={styles.serviceList} role="tablist" aria-label="Services" aria-orientation="vertical">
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
          return (
            <div
              id={`service-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`service-tab-${item.id}`}
              aria-hidden={!selected}
              inert={!selected}
              className={`${styles.servicePanel} ${selected ? styles.servicePanelActive : ""}`}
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
  const active = items[selected];

  function choose(index: number, scroll = false) {
    setSelected(index);
    if (scroll) {
      cards.current[index]?.scrollIntoView({
        block: "nearest",
        inline: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  }

  function syncSelectionFromScroll() {
    const rail = cardRail.current;
    if (!rail) return;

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
    if (scrollFrame.current !== null) {
      window.cancelAnimationFrame(scrollFrame.current);
    }
    scrollFrame.current = window.requestAnimationFrame(syncSelectionFromScroll);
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
      choose(next, true);
      cards.current[next]?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const next = event.key === "Home" ? 0 : items.length - 1;
      choose(next, true);
      cards.current[next]?.focus();
    }
  }

  return (
    <>
      <div
        ref={cardRail}
        className={styles.industryCards}
        role="listbox"
        aria-label="Industries"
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
            onClick={() => choose(index, true)}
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
            onClick={() => choose((selected + items.length - 1) % items.length, true)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <label className={styles.industryProgress}>
            <span>EXPLORE INDUSTRIES</span>
            <input
              type="range"
              min={0}
              max={items.length - 1}
              step={1}
              value={selected}
              aria-valuetext={`Industry ${selected + 1} of ${items.length}: ${active.title}`}
              onChange={(event) => choose(Number(event.currentTarget.value), true)}
            />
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
            onClick={() => choose((selected + 1) % items.length, true)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}

      {active && (
        <div className={styles.industryDetails} aria-live="polite">
          <div>
            <h3 className={styles.detailEyebrow}>Typical challenge</h3>
            <p className={styles.industryChallenge}>{active.challenge}</p>
            <h3 className={`${styles.detailEyebrow} ${styles.detailServices}`}>Relevant services</h3>
            <div className={styles.serviceChips}>
              {active.services.map((service) => (
                <Link href={service.href} key={service.title}>
                  {service.title} <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className={styles.detailEyebrow}>Integrated solution</h3>
            <p>{active.solution}</p>
            <h3 className={`${styles.detailEyebrow} ${styles.detailServices}`}>Intended benefit</h3>
            <p>{active.benefit}</p>
            <p className={styles.illustrativeNote}>Illustrative example. Not client work.</p>
            <Link href="/contact" className={styles.textCta}>
              Book a consultation <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
