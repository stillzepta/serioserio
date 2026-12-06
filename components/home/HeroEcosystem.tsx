import ServiceVisual from "@/components/home/ServiceVisual";
import styles from "./hero-ecosystem.module.css";

export default function HeroEcosystem() {
  return (
    <div className={styles.scene}>
      <div className={styles.sceneIndex}>
        <span>CONNECTED / ILLUSTRATIVE MOCKUPS</span>
        <span>01 — 04 / CONCEPTS</span>
      </div>
      <div className={`${styles.tile} ${styles.webTile}`}>
        <ServiceVisual kind="web" label="" decorative compact />
      </div>
      <div className={`${styles.tile} ${styles.nfcTile}`}>
        <ServiceVisual kind="nfc" label="" decorative compact />
      </div>
      <div className={`${styles.tile} ${styles.brandTile}`}>
        <ServiceVisual kind="branding" label="" decorative compact />
      </div>
      <div className={`${styles.tile} ${styles.campaignTile}`}>
        <ServiceVisual kind="ads" label="" decorative compact />
      </div>
      <div className={styles.sceneFooter}>
        <span>Technology</span>
        <i aria-hidden="true" />
        <span>Brand</span>
        <i aria-hidden="true" />
        <span>Marketing</span>
      </div>
    </div>
  );
}
