import { TapExperience } from "./tap-experience";
import { TapFooter } from "./tap-footer";
import styles from "./tap.module.css";

const applications = [
  "Digital Menus", "Table Ordering", "Customer Reviews",
  "Product Catalogues", "Appointment Booking", "Digital Business Profiles",
];

const process = [
  ["Discover", "We learn how your customers move through your business."],
  ["Design", "We shape the touchpoint and its digital experience around your brand."],
  ["Deploy", "We set up the NFC touchpoints and the experiences behind them."],
];

function Marquee() {
  return (
    <div className={styles.marquee} aria-label={`NFC applications: ${applications.join(", ")}`}>
      <div aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <span key={index} className={styles.marqueeGroup}>
            {applications.map((name) => <span key={name}>{name}<i>◆</i></span>)}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TapPage() {
  return (
    <>
      <main id="top">
        <TapExperience marquee={<Marquee />} />
        <section className={styles.section}>
          <div className={`${styles.inner} ${styles.reveal}`}>
            <h2>From idea to tap in three steps</h2>
            <p className={styles.sectionIntro}>Serio creates physical and digital NFC experiences around your business’s identity and requirements.</p>
            <div className={`${styles.process} ${styles.stagger}`}>{process.map(([heading, description]) => (
              <div key={heading}><h3>{heading}</h3><p>{description}</p></div>
            ))}</div>
          </div>
        </section>
      </main>
      <TapFooter />
    </>
  );
}
