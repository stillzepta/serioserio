import Image from "next/image";
import PrototypeVisual from "@/components/home/PrototypeVisual";
import styles from "./brand-visual.module.css";

export default function AboutComposition() {
  return (
    <figure className={styles.composition}>
      <Image
        src="/images/serio/web-infrastructure.webp"
        alt=""
        fill
        preload
        sizes="(max-width: 900px) 100vw, 48vw"
        className={styles.background}
      />
      <div className={styles.diagram}>
        <PrototypeVisual
          name="why"
          label="Technology, creativity, marketing and intelligence connected around business growth"
          decorative
        />
      </div>
      <figcaption className={styles.caption}>
        <span>01 — 04</span>
        A connected system, shaped around the business.
      </figcaption>
    </figure>
  );
}
