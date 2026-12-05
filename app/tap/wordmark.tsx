import { Bebas_Neue } from "next/font/google";
import Logo from "@/components/Logo";
import { SITE } from "@/lib/config";
import styles from "./tap.module.css";

const display = Bebas_Neue({ subsets: ["latin"], weight: "400" });

export function TapWordmark() {
  return (
    <span className={styles.brandLockup}>
      <span aria-hidden="true">
        <Logo className={styles.brandLogo} />
      </span>
      <span className={display.className}>
        {SITE.name}
        <span className={styles.brandDot}>.</span>
        {SITE.nameAccent}
      </span>
    </span>
  );
}
