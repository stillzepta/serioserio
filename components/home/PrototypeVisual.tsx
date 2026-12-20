import type { CSSProperties } from "react";
import Image from "next/image";
import EcosystemDiagram from "@/components/home/EcosystemDiagram";
import ServiceVisual, { type ServiceVisualKind } from "@/components/home/ServiceVisual";
import styles from "@/app/(site)/home.module.css";

interface VisualAsset {
  src: string;
  position?: string;
}

const assets: Record<string, VisualAsset> = {
  offline: { src: "/images/serio/physical-presence.webp", position: "center 43%" },
  i0: { src: "/images/serio/restaurant-cafe.webp", position: "center 50%" },
  i1: { src: "/images/serio/local-discovery.webp", position: "center 50%" },
  i2: { src: "/images/serio/healthcare-wellness.webp", position: "center 42%" },
  i3: { src: "/images/serio/education.webp", position: "center 40%" },
  i4: { src: "/images/serio/real-estate.webp", position: "center 50%" },
  i5: { src: "/images/serio/professional-services.webp", position: "center 42%" },
  j1: { src: "/images/serio/local-business.webp", position: "center 50%" },
};

const serviceVisuals: Record<string, ServiceVisualKind> = {
  hero: "web",
  web: "web",
  nfc: "nfc",
  ai: "ai",
  ads: "ads",
  social: "social",
  influencers: "influencers",
  branding: "branding",
  seo: "seo",
  analytics: "analytics",
  p0: "seo",
  p1: "web",
  p2: "branding",
  p3: "ai",
  p4: "nfc",
  p5: "analytics",
  j0: "snack",
};

export default function PrototypeVisual({
  name,
  label,
  decorative = false,
  priority = false,
}: {
  name: string;
  label: string;
  decorative?: boolean;
  priority?: boolean;
}) {
  if (name === "why") {
    return (
      <div className={styles.visual} aria-hidden={decorative || undefined}>
        <EcosystemDiagram label={label} decorative={decorative} />
      </div>
    );
  }

  const serviceVisual = serviceVisuals[name];
  if (serviceVisual) {
    return (
      <div className={styles.visual} aria-hidden={decorative || undefined}>
        <ServiceVisual
          kind={serviceVisual}
          label={label}
          decorative={decorative}
          priority={priority}
        />
      </div>
    );
  }

  const asset = assets[name];
  if (!asset) return null;

  return (
    <div
      className={styles.visual}
      aria-hidden={decorative || undefined}
      style={{ "--visual-tone": "#24221e" } as CSSProperties}
    >
      <Image
        src={asset.src}
        alt={decorative ? "" : label}
        fill
        preload={priority}
        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 70vw, 45vw"
        className={styles.visualPhoto}
        style={{ objectPosition: asset.position ?? "center" }}
      />
    </div>
  );
}
