import Image from "next/image";
import type { Industry } from "./data";
import styles from "./tap.module.css";

const photoRoot = "/tap/photos";

const interiors = {
  restaurants: "Contactless table stand on a dining table in a warmly lit restaurant",
  cafes: "Contactless stand beside a coffee cup at a café counter",
  retail: "Contactless product tag on a linen shirt in a boutique",
  salons: "Contactless appointment stand at a salon reception desk",
  healthcare: "Small contactless plaque on a clinic reception counter",
  other: "Contactless business cards on a design studio reception desk",
} satisfies Record<Industry["id"], string>;

export function IndustryPhoto({
  id, className, sizes, decorative = false,
}: {
  id: Industry["id"];
  className?: string;
  sizes: string;
  decorative?: boolean;
}) {
  const filename = id === "healthcare" ? "healthcare-reception" : id;
  return (
    <Image
      src={`${photoRoot}/${filename}.webp`}
      alt={decorative ? "" : interiors[id]}
      width={960}
      height={720}
      sizes={sizes}
      className={className}
    />
  );
}

export function ItemPhoto({ name, large = false }: { name: string; large?: boolean }) {
  const slug = name.toLowerCase().replaceAll(" ", "-");
  return (
    <span className={large ? `${styles.thumbnail} ${styles.large}` : styles.thumbnail}>
      <Image src={`${photoRoot}/${slug}.webp`} alt={large ? name : ""} width={320} height={320} unoptimized />
    </span>
  );
}

export function ProductPhoto({ id }: { id: Industry["id"] }) {
  return <Image src={`/tap/products/${id}.webp`} alt="" width={640} height={480} sizes="(max-width: 480px) 65vw, 340px" />;
}
