"use client";

import Image from "next/image";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { contactHref } from "./data";
import { NfcIcon } from "./illustrations";
import { ItemPhoto } from "./photography";
import { TapWordmark } from "./wordmark";
import styles from "./tap.module.css";

export type PreviewAction = "menu" | "review" | "tap";

export function Hero({ onPreview }: { onPreview: (action: PreviewAction) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLButtonElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [phase, setPhase] = useState<"waiting" | "approaching" | "pulsing" | "settled" | "instant">("waiting");
  const tapped = phase === "settled" || phase === "instant";
  const near = phase === "approaching";
  const stageClasses = [
    styles.stage, near && styles.near, tapped && styles.tapped,
    (phase === "pulsing" || phase === "settled") && styles.pulse,
  ].filter(Boolean).join(" ");

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function simulateTap(scroll = false) {
    if (scroll) stage.current?.scrollIntoView({ block: "center" });
    if (timers.current.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("instant");
      return;
    }
    setPhase("approaching");
    timers.current = [
      setTimeout(() => setPhase("pulsing"), 680),
      setTimeout(() => {
        setPhase("settled");
        timers.current = [];
      }, 1250),
    ];
  }

  function tiltCard(event: PointerEvent<HTMLElement>) {
    const element = card.current;
    if (!element || event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    element.style.setProperty("--light-x", `${x * 100}%`);
    element.style.setProperty("--light-y", `${y * 100}%`);
    element.style.setProperty("--card-rotate-y", `${-12 + (x - .5) * 7}deg`);
    element.style.setProperty("--card-rotate-x", `${6 - (y - .5) * 5}deg`);
  }

  function resetTilt() {
    ["--light-x", "--light-y", "--card-rotate-y", "--card-rotate-x"].forEach((property) => card.current?.style.removeProperty(property));
  }

  return (
    <>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Serio Tap">
          <Link href="/" aria-label="Serio Social home">
            <TapWordmark />
          </Link>
          <Link href={contactHref} className={styles.navCta}>Get NFC</Link>
        </nav>
      </header>
      <section className={styles.hero}>
        <div className={styles.inner}>
          <div>
            <h1><span>One tap.</span><span>Endless possibilities.</span></h1>
            <div className={styles.heroIntro}>
              <p>Your business deserves more than just being discovered. It deserves to be chosen. See how a single NFC tap can open menus, reviews, catalogues and bookings for your customers.</p>
              <div className={styles.heroActions}>
                <button type="button" className={styles.primary} onClick={() => simulateTap(true)}>Experience NFC</button>
                <Link className={styles.outline} href={contactHref}>Get NFC for your business</Link>
              </div>
            </div>
          </div>
          <div ref={stage} className={stageClasses}>
            <div className={styles.stageArt}>
              <div className={styles.rings} aria-hidden="true"><i /><i /></div>
              <div className={styles.cardWrap} onPointerMove={tiltCard} onPointerLeave={resetTilt}>
                <button type="button" className={styles.card} ref={card} onClick={() => simulateTap()} aria-label="Tap the virtual NFC card (simulated demonstration)">
                  <i className={styles.cardFrame} />
                  <span className={styles.cardLogo}>SERIO<br />SOCIAL</span>
                  <span className={styles.cardUrl}>www.serio.social</span>
                  <span className={styles.cardText}>GROW YOUR BUSINESS TODAY</span>
                  <span className={styles.cardQr}>
                    <Image src="/tap/qr.svg" width={37} height={37} alt="QR code for www.serio.social/tap" loading="eager" unoptimized />
                  </span>
                  <span className={styles.cardTagline}>TAP INTO GROWTH.</span>
                  <span className={styles.cardNfc}><NfcIcon /><span>TAP OR SCAN<br />NO APP REQUIRED.</span></span>
                </button>
              </div>
              <div className={styles.phone}>
                <div className={styles.screen}>
                  <div className={styles.lockScreen} aria-hidden={tapped}>
                    <NfcIcon /><span>Waiting for a tap</span>
                  </div>
                  <div className={styles.sampleScreen} inert={!tapped}>
                    <div className={styles.sampleBrand}>
                      <b className={styles.serif}>Sample Café</b>
                      <small>Table 7 · Sample menu</small>
                    </div>
                    {tapped && (
                      <ul>
                        <li><ItemPhoto name="Filter coffee" /><span>Filter coffee<b>₹90</b></span></li>
                        <li><ItemPhoto name="Avocado toast" /><span>Avocado toast<b>₹260</b></span></li>
                      </ul>
                    )}
                    <div className={styles.sampleActions}>
                      <button type="button" onClick={() => onPreview("menu")}>Order</button>
                      <button type="button" className={styles.sampleReview} onClick={() => onPreview("review")}>Review</button>
                    </div>
                    <a href="#demo" onClick={(event) => { event.preventDefault(); onPreview("tap"); }}>Try the full demo <span aria-hidden="true"> ↗</span></a>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.caption}>
              <p aria-live="polite">{tapped ? "Sample Café opened. Simulated NFC demonstration." : "Tap the card to preview the experience."}</p>
              <button type="button" className={styles.replay} disabled={phase !== "settled" && phase !== "instant"}
                aria-label="Replay NFC animation" onClick={() => simulateTap()}><RotateCcw aria-hidden="true" /> Replay</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
