"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { businesses } from "./data";
import { IndustryDemo } from "./demo-phone";
import { Hero } from "./hero";
import type { PreviewAction } from "./hero";
import { IndustryPhoto, ProductPhoto } from "./photography";
import styles from "./tap.module.css";

const cafeIndex = businesses.findIndex((business) => business.id === "cafes");

export function TapExperience({ marquee }: { marquee: ReactNode }) {
  const [selection, setSelection] = useState({ index: 0, preview: "tap" as PreviewAction, revision: 0 });
  const [paused, setPaused] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const demo = useRef<HTMLElement>(null);
  const interactionUntil = useRef(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const industry = businesses[selection.index];

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const sections = [...document.getElementsByClassName(styles.reveal)];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add(styles.active);
          observer.unobserve(target);
        }
      });
    }, { threshold: .05 });
    sections.forEach((section) => {
      section.classList.add(styles.revealReady);
      observer.observe(section);
    });
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove(styles.revealReady));
    };
  }, []);

  useEffect(() => {
    const element = rail.current;
    if (!element || paused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");
    let frame = 0;
    let offset = element.scrollLeft;
    let direction = 1;
    let previousTime = 0;
    let visible = false;

    function animate(time: number) {
      if (!element) return;
      const elapsed = previousTime ? Math.min(time - previousTime, 40) : 0;
      previousTime = time;
      const interacting = time < interactionUntil.current ||
        element.matches(":focus-within") || (canHover.matches && element.matches(":hover"));

      if (!document.hidden && !interacting) {
        const max = element.scrollWidth - element.clientWidth;
        const edgeDistance = Math.min(offset, max - offset);
        const ease = .22 + .78 * Math.min(1, Math.max(0, edgeDistance / 110));
        offset = Math.max(0, Math.min(max, offset + direction * elapsed * .038 * ease));
        if (offset === max) direction = -1;
        if (offset === 0) direction = 1;
        element.scrollLeft = offset;
      } else {
        offset = element.scrollLeft;
      }
      frame = requestAnimationFrame(animate);
    }

    function syncAnimation() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      if (element && visible && element.scrollWidth > element.clientWidth && !motion.matches) {
        offset = element.scrollLeft;
        frame = requestAnimationFrame(animate);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    });
    observer.observe(element);
    const size = new ResizeObserver(syncAnimation);
    size.observe(element);
    motion.addEventListener("change", syncAnimation);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      motion.removeEventListener("change", syncAnimation);
    };
  }, [paused]);

  function deferAutoScroll() {
    interactionUntil.current = performance.now() + 2400;
  }

  function revealDemo() {
    demo.current?.focus({ preventScroll: true });
    demo.current?.scrollIntoView({ block: "start" });
  }

  function select(index: number, showDemo = false) {
    deferAutoScroll();
    setSelection((current) => current.index === index ? current : { index, preview: "tap", revision: current.revision + 1 });
    const card = buttons.current[index];
    const element = rail.current;
    if (card && element) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      element.scrollTo({
        left: card.offsetLeft - (element.clientWidth - card.offsetWidth) / 2,
        behavior: reducedMotion ? "instant" : "smooth",
      });
    }
    if (showDemo) revealDemo();
  }

  function move(direction: number) {
    select((selection.index + direction + businesses.length) % businesses.length);
  }

  function openCafe(preview: PreviewAction) {
    setSelection((current) => ({ index: cafeIndex, preview, revision: current.revision + 1 }));
    revealDemo();
  }

  return (
    <>
      <Hero onPreview={openCafe} />
      {marquee}
      <section id="discover" className={`${styles.section} ${styles.discovery}`}>
        <div className={`${styles.inner} ${styles.reveal}`}>
          <div className={`${styles.discoveryHeader} ${styles.stagger}`}>
            <div><h2>See NFC in your business.</h2><p className={styles.sectionIntro}>Choose one to see its NFC experience.</p></div>
            <div className={styles.arrows}>
              <button type="button" aria-label="Previous business" onClick={() => move(-1)}>‹</button>
              <button type="button" aria-label="Next business" onClick={() => move(1)}>›</button>
              <button type="button" className={styles.motionControl} aria-label={paused ? "Play moving content" : "Pause moving content"} data-paused={paused} onClick={() => setPaused((value) => !value)}>
                {paused ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="currentColor" /></svg>
                  : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4v12M13 4v12" stroke="currentColor" strokeWidth="2" /></svg>}
              </button>
            </div>
          </div>
          <div className={styles.rail} ref={rail} tabIndex={0} role="region" aria-label="Business types. Use arrow keys."
            onPointerDown={deferAutoScroll} onPointerUp={deferAutoScroll}
            onPointerCancel={deferAutoScroll} onWheel={deferAutoScroll}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                move(event.key === "ArrowRight" ? 1 : -1);
              }
            }}>
            {businesses.map((business, index) => (
              <button type="button" key={business.id} ref={(node) => { buttons.current[index] = node; }}
                data-industry={business.id}
                className={index === selection.index ? `${styles.category} ${styles.active}` : styles.category}
                aria-pressed={index === selection.index} aria-controls="demo" onClick={() => select(index, true)}>
                <IndustryPhoto id={business.id} sizes="(max-width: 860px) 190px, 252px" decorative />
                <span className={styles.categoryLabel}><b className={styles.serif}>{business.category}</b><small>{business.placement}</small></span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section id="demo" ref={demo} tabIndex={-1} aria-labelledby="demo-title" className={`${styles.section} ${styles.demo}`}>
        <div className={`${styles.inner} ${styles.demoGrid} ${styles.reveal}`}>
          <header key={`story-${industry.id}`} className={styles.demoContext}>
            <p className={styles.industryName}>{industry.category}</p>
            <h2 id="demo-title">{industry.story.headline}</h2>
            <p className={styles.demoDescription}>{industry.story.description}</p>
          </header>
          <figure key={`product-${industry.id}`} className={styles.touchpoint}>
            <div className={styles.productStage}>
              <div className={styles.productSignal} aria-hidden="true"><i /><i /></div>
              <ProductPhoto id={industry.id} />
            </div>
            <figcaption>{industry.story.product}</figcaption>
          </figure>
          <div className={styles.demoInteraction}>
            <IndustryDemo key={selection.revision} industry={industry} preview={selection.preview} />
            <p className={`${styles.muted} ${styles.simulationNote}`}>Simulated demonstration with a fictional business. Nothing is sent or ordered.</p>
          </div>
          <ul key={`benefits-${industry.id}`} className={styles.demoBenefits}>
            {industry.story.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
