"use client";

import { useState } from "react";
import styles from "@/components/services/service-pages.module.css";
import type { ServiceId } from "@/lib/services";

const menuItems = [
  { name: "Cold Brew", price: 180 },
  { name: "Filter Coffee", price: 90 },
  { name: "Masala Egg Toast", price: 150 },
  { name: "Paneer Bowl", price: 260 },
];

const questions = [
  ["What are your opening hours?", "A verified business-hours answer would appear here."],
  ["Can I book a table?", "A booking flow can be connected once the business details are confirmed."],
  ["How can I get a quote?", "The assistant can collect an enquiry for the team to review."],
];

type ServiceDemoProps = {
  serviceId: ServiceId;
};

export default function ServiceDemo({ serviceId }: ServiceDemoProps) {
  const [cart, setCart] = useState<number[]>([]);
  const [orderPreview, setOrderPreview] = useState(false);
  const [experience, setExperience] = useState<"menu" | "review" | "card">("menu");
  const [tapped, setTapped] = useState(false);
  const [rating, setRating] = useState(0);
  const [question, setQuestion] = useState<number | null>(null);

  if (serviceId === "web") {
    const total = cart.reduce((sum, itemIndex) => sum + menuItems[itemIndex].price, 0);

    return (
      <section className={styles.demoSection} aria-labelledby="service-demo-title">
        <div className={styles.demoIntro}>
          <div>
            <p className={styles.eyebrow}>Interactive demo · simulation</p>
            <h2 id="service-demo-title">Browse, add, check out.</h2>
            <p>A sample storefront with sample items. No order is sent and no payment is taken.</p>
          </div>
          <div className={styles.demoWidget}>
            <div className={styles.widgetHeader}>
              <span>Sample storefront</span>
              <span>Menu simulation</span>
            </div>
            {orderPreview ? (
              <div className={styles.demoResult} aria-live="polite">
                <h3>Order preview complete</h3>
                <p>This is a simulation. Nothing was ordered or charged.</p>
                <button type="button" className={styles.demoButton} onClick={() => {
                  setCart([]);
                  setOrderPreview(false);
                }}>
                  Start again
                </button>
              </div>
            ) : (
              <>
                <div className={styles.menuList}>
                  {menuItems.map((item, index) => (
                    <div className={styles.menuItem} key={item.name}>
                      <span>
                        <strong>{item.name}</strong>
                        <small>Sample item · ₹{item.price}</small>
                      </span>
                      <button
                        type="button"
                        className={styles.demoButton}
                        onClick={() => setCart((items) => [...items, index])}
                        aria-label={`Add sample ${item.name}`}
                      >
                        Add
                      </button>
                    </div>
                  ))}
                </div>
                <div className={styles.widgetFooter}>
                  <span>{cart.length ? `${cart.length} sample item${cart.length === 1 ? "" : "s"} · ₹${total}` : "No items selected"}</span>
                  <button
                    type="button"
                    className={styles.demoButton}
                    disabled={cart.length === 0}
                    onClick={() => setOrderPreview(true)}
                  >
                    Preview checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (serviceId === "nfc") {
    return (
      <section className={styles.demoSection} aria-labelledby="service-demo-title">
        <div className={styles.demoIntro}>
          <div>
            <p className={styles.eyebrow}>Interactive demo · simulation</p>
            <h2 id="service-demo-title">Tap, then choose an experience.</h2>
            <p>Explore sample tap destinations. No NFC hardware or external service is activated.</p>
            <div className={styles.demoTabs} role="group" aria-label="Simulated NFC experience">
              {(["menu", "review", "card"] as const).map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={experience === item}
                  onClick={() => {
                    setExperience(item);
                    setTapped(false);
                    setRating(0);
                  }}
                >
                  {item === "menu" ? "Tap to menu" : item === "review" ? "Tap to review" : "Digital card"}
                </button>
              ))}
            </div>
            <button type="button" className={styles.demoAction} onClick={() => setTapped(true)}>
              Tap the stand (simulated) <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className={`${styles.demoWidget} ${styles.tapWidget}`} aria-live="polite">
            {!tapped ? (
              <p>Press “Tap the stand” to preview a destination.</p>
            ) : experience === "menu" ? (
              <>
                <h3>Sample menu</h3>
                {menuItems.slice(0, 3).map((item) => (
                  <div className={styles.menuItem} key={item.name}>
                    <span>{item.name}</span>
                    <span>₹{item.price}</span>
                  </div>
                ))}
                <small className={styles.demoNote}>Simulated tap-to-menu. No order is placed.</small>
              </>
            ) : experience === "review" ? (
              <>
                <h3>How was your visit?</h3>
                <div className={styles.ratingStars} role="group" aria-label="Choose a simulated rating">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      type="button"
                      key={value}
                      aria-label={`${value} stars`}
                      aria-pressed={rating === value}
                      onClick={() => setRating(value)}
                    >
                      {value <= rating ? "★" : "☆"}
                    </button>
                  ))}
                </div>
                {rating > 0 && <p className={styles.demoNote}>Mock review flow. Nothing was posted.</p>}
              </>
            ) : (
              <>
                <h3>Digital card preview</h3>
                <p>Tap destinations can share approved business contact details.</p>
                <button
                  type="button"
                  className={styles.demoButton}
                  onClick={() => setTapped(false)}
                >
                  Reset preview
                </button>
                <small className={styles.demoNote}>No contact details are stored or shared in this simulation.</small>
              </>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (serviceId === "ai") {
    return (
      <section className={styles.demoSection} aria-labelledby="service-demo-title">
        <div className={styles.demoIntro}>
          <div>
            <p className={styles.eyebrow}>Workflow · simulated</p>
            <h2 id="service-demo-title">From enquiry to follow-up.</h2>
            <p>See how a configured assistant might respond. No message is sent and no automation runs.</p>
            <div className={styles.questionList}>
              {questions.map(([prompt], index) => (
                <button
                  type="button"
                  key={prompt}
                  aria-pressed={question === index}
                  onClick={() => setQuestion(index)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.demoWidget} aria-live="polite">
            <div className={styles.widgetHeader}>
              <span>Assistant</span>
              <span>Simulation</span>
            </div>
            {question === null ? (
              <p className={styles.chatEmpty}>Choose a question to preview a simulated reply.</p>
            ) : (
              <div className={styles.chatMessages}>
                <p className={styles.chatQuestion}>{questions[question][0]}</p>
                <p className={styles.chatAnswer}>{questions[question][1]}</p>
              </div>
            )}
            {question !== null && (
              <button type="button" className={styles.demoButton} onClick={() => setQuestion(null)}>
                Clear simulation
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }

  return null;
}
