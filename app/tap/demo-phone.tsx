"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { days, reviewTags, rupees, times } from "./data";
import type { BookingDemo, Industry, OrderDemo, RetailDemo } from "./data";
import type { PreviewAction } from "./hero";
import { NfcIcon } from "./illustrations";
import { ItemPhoto } from "./photography";
import styles from "./tap.module.css";

function useScreens<Screen extends string>(initial: readonly Screen[]) {
  const [history, setHistory] = useState(initial);
  return {
    screen: history[history.length - 1],
    go: (screen: Screen) => setHistory((current) => [...current, screen]),
    back: history.length > 1 ? () => setHistory((current) => current.slice(0, -1)) : undefined,
  };
}

function Frame({ name, screen, back, header, footer, children }: {
  name: string;
  screen: string;
  back?: () => void;
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const content = useRef<HTMLDivElement>(null);
  const previous = useRef(screen);

  useEffect(() => {
    if (previous.current === screen) return;
    previous.current = screen;
    content.current?.focus();
  }, [screen]);

  return (
    <div className={styles.phone}>
      <div className={styles.screen}>
        <div className={styles.screenHeader}>
          {back ? <button type="button" onClick={back} aria-label="Back"><ChevronLeft aria-hidden="true" /></button> :
            <span className={styles.screenMark}><NfcIcon /></span>}
          <div className={styles.screenBrand}><b>{name}</b><small>Sample experience</small></div>
          {header}
        </div>
        <div key={screen} className={styles.screenBody} ref={content} tabIndex={-1}>
          {children}
        </div>
        {footer}
      </div>
    </div>
  );
}

function TapPrompt({ name, onTap }: { name: string; onTap: () => void }) {
  return (
    <div className={styles.tapPrompt}>
      <span className={styles.tapMark}><NfcIcon /></span>
      <h3>{name}</h3>
      <button type="button" className={styles.tapButton} onClick={onTap}>Tap the NFC tag <ArrowRight aria-hidden="true" /></button>
      <p className={styles.muted}>Simulated tap. Nothing is sent.</p>
    </div>
  );
}

function Choice({ children, onClick, pressed }: {
  children: ReactNode;
  onClick: () => void;
  pressed?: boolean;
}) {
  return (
    <button type="button" className={pressed ? `${styles.choice} ${styles.active}` : styles.choice} aria-pressed={pressed} onClick={onClick}>
      {children}
    </button>
  );
}

function Primary({ children, onClick, disabled }: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return <button type="button" className={styles.primary} onClick={onClick} disabled={disabled}>{children}</button>;
}

function Chips({ label, values, selected, onSelect }: {
  label: string;
  values: readonly string[];
  selected: readonly string[];
  onSelect: (value: string) => void;
}) {
  return (
    <div className={styles.chips} role="group" aria-label={label}>
      {values.map((value) => {
        const active = selected.includes(value);
        return <button type="button" key={value} className={active ? styles.active : undefined} aria-pressed={active} onClick={() => onSelect(value)}>{value}</button>;
      })}
    </div>
  );
}

function Confirmation({ title, children, reset, resetLabel = "Start again" }: {
  title: string;
  children: ReactNode;
  reset: () => void;
  resetLabel?: string;
}) {
  return (
    <div className={styles.confirmation}>
      <div className={styles.check} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><path d="M5 12l5 5 9-10" /></svg>
      </div>
      <h3>{title}</h3>
      {children}
      <Choice onClick={reset}>{resetLabel}</Choice>
    </div>
  );
}

type FlowProps = { name: string; reset: () => void };
type OrderScreen = "tap" | "welcome" | "menu" | "cart" | "ordered" | "review" | "reviewed";

function Ordering({ name, demo, preview, reset }: FlowProps & { demo: OrderDemo; preview: PreviewAction }) {
  const { screen, go, back } = useScreens<OrderScreen>(preview === "tap" ? ["tap"] : ["tap", "welcome", preview]);
  const categories = Object.keys(demo.menu);
  const [category, setCategory] = useState(categories[0]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [table, setTable] = useState(7);
  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const basket = Object.values(demo.menu).flat().filter(([item]) => quantities[item] > 0);
  const total = basket.reduce((sum, [item, price]) => sum + price * quantities[item], 0);

  function adjust(item: string, change: number) {
    setQuantities((current) => ({ ...current, [item]: Math.max(0, (current[item] ?? 0) + change) }));
  }

  function renderItem([item, price]: readonly [string, number]) {
    const quantity = quantities[item] ?? 0;
    return (
      <div className={styles.itemRow} key={item}>
        <ItemPhoto name={item} />
        <span>{item}<em>{rupees(price)}</em></span>
        <span className={styles.quantity}>
          <button type="button" disabled={!quantity} onClick={() => adjust(item, -1)} aria-label={`Remove one ${item}`}>−</button>
          <b aria-live="polite">{quantity}</b>
          <button type="button" onClick={() => adjust(item, 1)} aria-label={`Add one ${item}`}>+</button>
        </span>
      </div>
    );
  }

  function toggleTag(tag: string) {
    setTags((current) => current.includes(tag) ? current.filter((entry) => entry !== tag) : [...current, tag]);
  }

  const showTable = screen === "menu" || screen === "cart" || screen === "ordered";
  const tableControl = showTable && (
    <label className={styles.tableControl}>
      Table
      <select value={table} onChange={(event) => setTable(Number(event.target.value))} aria-label="Table number">
        {Array.from({ length: 12 }, (_, index) => <option key={index + 1}>{index + 1}</option>)}
      </select>
    </label>
  );
  const cartButton = screen === "menu" && basket.length > 0 && (
    <button type="button" className={`${styles.primary} ${styles.cartButton}`} onClick={() => go("cart")}>View order · {rupees(total)}</button>
  );

  return (
    <Frame name={name} screen={screen} back={back} header={tableControl} footer={cartButton}>
      {screen === "tap" && <TapPrompt name={name} onTap={() => go("welcome")} />}
      {screen === "welcome" && <>
        <h3>Welcome</h3>
        <Choice onClick={() => go("menu")}><span className={styles.choiceRow}>Order from your table <ChevronRight aria-hidden="true" /></span></Choice>
        <Choice onClick={() => go("review")}><span className={styles.choiceRow}>Leave a review <ChevronRight aria-hidden="true" /></span></Choice>
      </>}
      {screen === "menu" && <>
        <div className={styles.tabs} role="group" aria-label="Menu categories">
          {categories.map((entry) => (
            <button type="button" key={entry} aria-pressed={category === entry} className={category === entry ? styles.active : undefined} onClick={() => setCategory(entry)}>{entry}</button>
          ))}
        </div>
        {demo.menu[category].map(renderItem)}
      </>}
      {screen === "cart" && <>
        <h3>Your order</h3>
        {basket.length ? basket.map(renderItem) : <p>Your cart is empty.</p>}
        <div className={styles.orderSummary}>
          <p className={styles.total}>Total <b>{rupees(total)}</b></p>
          <p className={styles.muted}>Serving to Table {table}. Change it above.</p>
        </div>
        <Primary disabled={!basket.length} onClick={() => go("ordered")}>Confirm order (simulated)</Primary>
      </>}
      {screen === "ordered" && <Confirmation title="Order sent" reset={reset} resetLabel="Start a new order">
        <p>Table {table} · {rupees(total)}</p>
        <p className={styles.muted}>Simulated. No order was placed.</p>
        <Primary onClick={() => go("review")}>Leave a review</Primary>
      </Confirmation>}
      {screen === "review" && <>
        <h3>How was your visit?</h3>
        <div className={styles.stars} role="group" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((value) => (
            <button type="button" key={value} aria-pressed={value === rating} aria-label={value === 1 ? "1 star" : `${value} stars`} className={value <= rating ? `${styles.star} ${styles.active}` : styles.star} onClick={() => setRating(value)}>★</button>
          ))}
        </div>
        <Chips label="Review highlights" values={reviewTags} selected={tags} onSelect={toggleTag} />
        <Primary disabled={!rating} onClick={() => go("reviewed")}>Submit review (simulated)</Primary>
      </>}
      {screen === "reviewed" && <Confirmation title="Thank you" reset={reset} resetLabel="Back to start">
        <p className={styles.muted}>Simulated review. Nothing was submitted.</p>
      </Confirmation>}
    </Frame>
  );
}

function Booking({ name, demo, reset }: FlowProps & { demo: BookingDemo }) {
  const { screen, go, back } = useScreens<"tap" | "services" | "slots" | "booked">(["tap"]);
  const [service, setService] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");

  function selectService(value: string) {
    if (value === service) return;
    setService(value);
    setDay("");
    setTime("");
  }

  return (
    <Frame name={name} screen={screen} back={back}>
      {screen === "tap" && <TapPrompt name={name} onTap={() => go("services")} />}
      {screen === "services" && <>
        <h3>Services</h3>
        {demo.note && <p className={styles.muted}>{demo.note}</p>}
        {demo.services.map(([title, duration]) => (
          <Choice key={title} pressed={title === service} onClick={() => selectService(title)}>
            <span className={styles.choiceRow}><b>{title}</b><small>{duration}</small></span>
          </Choice>
        ))}
        <Primary disabled={!service} onClick={() => go("slots")}>Choose a time</Primary>
      </>}
      {screen === "slots" && <>
        <h3>{service}</h3>
        <div className={styles.slotGroup}>
          <p>Choose a day</p>
          <Chips label="Day" values={days} selected={[day]} onSelect={setDay} />
        </div>
        <div className={styles.slotGroup}>
          <p>Sample times</p>
          <Chips label="Time" values={times} selected={[time]} onSelect={setTime} />
        </div>
        <Primary disabled={!day || !time} onClick={() => go("booked")}>Confirm booking (simulated)</Primary>
      </>}
      {screen === "booked" && <Confirmation title="Booking confirmed" reset={reset}>
        <p>{service} · {day} {time}</p>
        <p className={styles.muted}>Simulated. Nothing was actually submitted.</p>
      </Confirmation>}
    </Frame>
  );
}

function Retail({ name, demo, reset }: FlowProps & { demo: RetailDemo }) {
  const { screen, go, back } = useScreens<"tap" | "catalogue" | "product" | "sent">(["tap"]);
  const [product, setProduct] = useState(demo.products[0]);
  const [title, price] = product;
  return (
    <Frame name={name} screen={screen} back={back}>
      {screen === "tap" && <TapPrompt name={name} onTap={() => go("catalogue")} />}
      {screen === "catalogue" && <>
        <h3>Catalogue</h3>
        <div className={styles.offer}>Sample offer: 10% off this week</div>
        <div className={styles.productGrid}>
          {demo.products.map((entry) => (
            <button type="button" className={styles.productCard} key={entry[0]} onClick={() => { setProduct(entry); go("product"); }}>
              <ItemPhoto name={entry[0]} />
              <span>{entry[0]}</span>
              <b>{rupees(entry[1])}</b>
            </button>
          ))}
        </div>
      </>}
      {screen === "product" && <>
        <ItemPhoto name={title} large />
        <h3>{title}</h3>
        <b>{rupees(price)}</b>
        <p className={styles.muted}>Sample description. Soft, durable and made to last.</p>
        <Primary onClick={() => go("sent")}>Ask about this item</Primary>
        <h3 className={styles.reviewHeading}>Sample reviews</h3>
        {demo.reviews.map(([reviewer, message]) => (
          <p key={reviewer}><b aria-label="5 stars">★★★★★</b> {message}<br /><span className={styles.muted}>{reviewer}</span></p>
        ))}
      </>}
      {screen === "sent" && <Confirmation title="Enquiry sent" reset={reset}>
        <p>We’ll get back to you about this item.</p>
        <p className={styles.muted}>Simulated. Nothing was actually submitted.</p>
      </Confirmation>}
    </Frame>
  );
}

function Profile({ name, reset }: FlowProps) {
  const { screen, go, back } = useScreens<"tap" | "profile" | "enquiry" | "sent">(["tap"]);
  const [message, setMessage] = useState("");
  const [customer, setCustomer] = useState("");
  const [enquiry, setEnquiry] = useState("");
  return (
    <Frame name={name} screen={screen} back={back}>
      {screen === "tap" && <TapPrompt name={name} onTap={() => go("profile")} />}
      {screen === "profile" && <>
        <div className={styles.profileHeading}><h3>{name}</h3><small>Sample design studio</small></div>
        <p className={styles.muted}>Mon–Sat · 10am–7pm<br />12 Sample Street, Sample City</p>
        {["Call", "WhatsApp", "Website"].map((action) => <Choice key={action} onClick={() => setMessage(action)}>
          <span className={styles.choiceRow}>{action} <ChevronRight aria-hidden="true" /></span>
        </Choice>)}
        <Primary onClick={() => { setMessage(""); go("enquiry"); }}>Send an enquiry</Primary>
        {message && <p className={styles.toast} role="status">Simulated: {message} (no real action)</p>}
      </>}
      {screen === "enquiry" && <>
        <h3>Send an enquiry</h3>
        <input placeholder="Your name" aria-label="Name" value={customer} onChange={(event) => setCustomer(event.target.value)} />
        <textarea rows={4} placeholder="How can we help?" aria-label="Message" value={enquiry} onChange={(event) => setEnquiry(event.target.value)} />
        <Primary onClick={() => go("sent")}>Send (simulated)</Primary>
      </>}
      {screen === "sent" && <Confirmation title="Enquiry sent" reset={reset}>
        <p>Thanks for getting in touch.</p>
        <p className={styles.muted}>Simulated. Nothing was actually submitted.</p>
      </Confirmation>}
    </Frame>
  );
}

export function IndustryDemo({ industry, preview }: { industry: Industry; preview: PreviewAction }) {
  const [revision, setRevision] = useState(0);
  const phone = useRef<HTMLDivElement>(null);
  const reset = () => setRevision((current) => current + 1);

  useEffect(() => {
    if (revision > 0) phone.current?.querySelector("button")?.focus();
  }, [revision]);

  const { name, demo } = industry;
  let flow: ReactNode;
  switch (demo.kind) {
    case "order":
      flow = <Ordering key={revision} demo={demo} preview={revision === 0 ? preview : "tap"} name={name} reset={reset} />;
      break;
    case "booking":
      flow = <Booking key={revision} demo={demo} name={name} reset={reset} />;
      break;
    case "retail":
      flow = <Retail key={revision} demo={demo} name={name} reset={reset} />;
      break;
    case "profile":
      flow = <Profile key={revision} name={name} reset={reset} />;
      break;
  }
  return <div ref={phone}>{flow}</div>;
}
