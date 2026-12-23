"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import IntakeForm from "@/components/IntakeForm";
import Spill from "@/components/Spill";
import { SERVICE_GROUPS } from "@/components/home/data";
import { SERVICES, type ServiceId } from "@/lib/services";
import styles from "@/app/(site)/home.module.css";

export default function ServiceMix() {
  const [open, setOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [selected, setSelected] = useState<ServiceId[]>([]);
  const mixPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (reviewOpen) {
        setReviewOpen(false);
      } else {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, reviewOpen]);

  function toggleService(serviceId: ServiceId) {
    setSelected((current) =>
      current.includes(serviceId)
        ? current.filter((id) => id !== serviceId)
        : [...current, serviceId],
    );
  }

  function closeBackdrop(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      setReviewOpen(false);
      setOpen(false);
    }
  }

  function showEnquiry() {
    mixPanelRef.current?.scrollTo({ top: 0 });
    setReviewOpen(true);
  }

  const selectedServices = SERVICES.filter((service) => selected.includes(service.id));

  return (
    <>
      <div className={styles.mixEntry}>
        <Spill
          type="button"
          variant="text"
          className="white"
          onClick={() => {
            setReviewOpen(false);
            setOpen(true);
          }}
          aria-haspopup="dialog"
        >
          Build your mix
        </Spill>
      </div>

      {open && (
        <div
          className={`${styles.mixOverlay} ${reviewOpen ? styles.mixOverlayEnquiry : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-mix-title"
          onMouseDown={closeBackdrop}
        >
          <div
            ref={mixPanelRef}
            className={`${styles.mixPanel} ${reviewOpen ? styles.mixPanelEnquiry : ""}`}
          >
            {reviewOpen ? (
              <>
                <div className={styles.mixHeader}>
                  <div>
                    <p className={styles.mixEyebrow}>Business enquiry</p>
                    <h2 id="service-mix-title">Where can we help?</h2>
                  </div>
                  <button
                    type="button"
                    className={styles.mixClose}
                    onClick={() => {
                      setReviewOpen(false);
                      setOpen(false);
                    }}
                    aria-label="Close enquiry"
                  >
                    ×
                  </button>
                </div>
                <p className={styles.mixEnquiryLead}>
                  Share a few details and we’ll follow up using the contact information you provide.
                </p>
                <p className={styles.mixSelectedServices}>
                  Selected services: {selectedServices.map((service) => service.title).join(", ")}
                </p>
                <button
                  type="button"
                  className={styles.mixBack}
                  onClick={() => setReviewOpen(false)}
                >
                  ← Change selected services
                </button>
                <IntakeForm
                  selectedServices={selectedServices.map((service) => service.title)}
                  submitVariant="white"
                />
              </>
            ) : (
              <>
                <div className={styles.mixHeader}>
                  <div>
                    <p className={styles.mixEyebrow}>Service selection</p>
                    <h2 id="service-mix-title">Build your mix.</h2>
                  </div>
                  <button
                    type="button"
                    className={styles.mixClose}
                    onClick={() => setOpen(false)}
                    aria-label="Close service selection"
                  >
                    ×
                  </button>
                </div>

                <p className={styles.mixLead}>Choose the existing services that fit your goals.</p>

                <div className={styles.mixGroups}>
                  {SERVICE_GROUPS.map((group, groupIndex) => (
                    <section className={styles.mixGroup} key={group}>
                      <h3>{group}</h3>
                      <div className={styles.mixTiles}>
                        {SERVICES.filter((service) => service.group === groupIndex).map((service) => {
                          const isSelected = selected.includes(service.id);
                          return (
                            <button
                              type="button"
                              className={`${styles.mixTile} ${isSelected ? styles.mixTileSelected : ""}`}
                              aria-pressed={isSelected}
                              onClick={() => toggleService(service.id)}
                              key={service.id}
                            >
                              <span className={styles.mixTileIndex}>
                                {String(SERVICES.indexOf(service) + 1).padStart(2, "0")}
                              </span>
                              <span className={styles.mixTileCheck} aria-hidden="true">
                                {isSelected ? "✓" : "+"}
                              </span>
                              <strong>{service.title}</strong>
                              <small>{service.description}</small>
                            </button>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
