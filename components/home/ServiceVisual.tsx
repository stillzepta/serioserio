import Image from "next/image";
import styles from "./service-visual.module.css";

export type ServiceVisualKind =
  | "web"
  | "nfc"
  | "ai"
  | "ads"
  | "social"
  | "influencers"
  | "branding"
  | "seo"
  | "analytics"
  | "snack";

export default function ServiceVisual({
  kind,
  label,
  decorative = false,
  compact = false,
  priority = false,
}: {
  kind: ServiceVisualKind;
  label: string;
  decorative?: boolean;
  compact?: boolean;
  priority?: boolean;
}) {
  return (
    <div
      className={styles.frame}
      data-kind={kind}
      data-compact={compact || undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
    >
      {kind === "web" && (
        <>
          <div className={styles.webWindow}>
            <div className={styles.browserBar}>
              <span className={styles.windowDots}><i /><i /><i /></span>
              <span className={styles.addressBar}>fieldhouse.studio</span>
              <span className={styles.browserArrow}>↗</span>
            </div>
            <div className={styles.webNav}>
              <strong>FIELD HOUSE</strong>
              <span>STORY&nbsp; MENU&nbsp; ORDER</span>
            </div>
            <div className={styles.webHero}>
              <div className={styles.webCopy}>
                <span>GOOD FOOD, GOOD COMPANY</span>
                <p className={styles.webHeadline}>Made for the everyday table.</p>
                <b>VIEW THE MENU <i aria-hidden="true">↗</i></b>
              </div>
              <div className={styles.webPhoto}>
                <Image
                  src="/images/serio/restaurant-cafe.webp"
                  alt=""
                  fill
                  preload={priority}
                  sizes="(max-width: 700px) 36vw, 22vw"
                />
              </div>
            </div>
            <div className={styles.webFooter}>
              <span>Direct ordering</span>
              <span>Mobile-first layout</span>
              <span>Made to explore</span>
            </div>
          </div>
          <div className={styles.webPhone}>
            <div className={styles.phoneShell}>
              <span className={styles.phoneNotch} />
              <div className={styles.phoneScreen}>
                <small>FIELD HOUSE</small>
                <strong>Good things,<br />made daily.</strong>
                <span className={styles.phonePhoto}>
                  <Image src="/images/serio/restaurant-cafe.webp" alt="" fill sizes="100px" />
                </span>
                <b>ORDER ONLINE <i aria-hidden="true">↗</i></b>
              </div>
            </div>
          </div>
          <span className={styles.visualTag}>ILLUSTRATIVE WEBSITE / STOREFRONT CONCEPT</span>
        </>
      )}

      {kind === "nfc" && (
        <>
          <div className={styles.nfcBackdrop}>
            <span className={styles.nfcEyebrow}>SMART TOUCHPOINT / 01</span>
            <div className={styles.nfcStand}>
              <Image
                src="/tap/products/cafes.webp"
                alt=""
                fill
                preload={priority}
                sizes="(max-width: 700px) 38vw, 24vw"
                className={styles.nfcStandImage}
              />
            </div>
            <div className={styles.nfcPhone}>
              <div className={styles.phoneShell}>
                <span className={styles.phoneNotch} />
                <div className={styles.phoneScreen}>
                  <small>THE CORNER / CAFÉ</small>
                  <strong>Good coffee.<br />Close by.</strong>
                  <span className={styles.menuLine}><i /> Coffee & tea</span>
                  <span className={styles.menuLine}><i /> Something sweet</span>
                  <b>OPEN MENU <i aria-hidden="true">↗</i></b>
                </div>
              </div>
            </div>
            <span className={styles.nfcWave} aria-hidden="true"><i /><i /><i /></span>
            <span className={styles.visualTag}>TAP / OPEN / CONNECT</span>
          </div>
        </>
      )}

      {kind === "ai" && (
        <div className={styles.workflow}>
          <div className={styles.sceneHeading}>
            <span>CUSTOMER QUESTIONS</span>
            <b>01 — 03</b>
          </div>
          <div className={styles.workflowFlow}>
            <div className={styles.workflowNode}>
              <span className={styles.nodeIcon}>01</span>
              <span><b>Customer question</b><small>Website chat</small></span>
            </div>
            <span className={styles.workflowLink} aria-hidden="true">↓</span>
            <div className={`${styles.workflowNode} ${styles.assistantNode}`}>
              <span className={styles.nodeIcon}>✳</span>
              <span><b>Assistant answers</b><small>Common questions</small></span>
            </div>
            <span className={styles.workflowLink} aria-hidden="true">↓</span>
            <div className={styles.workflowNode}>
              <span className={styles.nodeIcon}>03</span>
              <span><b>Team takes over</b><small>When needed</small></span>
            </div>
          </div>
          <span className={styles.visualTag}>ILLUSTRATIVE FLOW / CONCEPT ONLY</span>
        </div>
      )}

      {kind === "ads" && (
        <div className={styles.campaign}>
          <div className={styles.sceneHeading}>
            <span>CAMPAIGN CREATIVE</span>
            <b>DRAFT / 01</b>
          </div>
          <div className={styles.adPlacements}>
            <div className={styles.socialAd}>
              <div className={styles.adTopline}><i /> FIELD HOUSE <span>•••</span></div>
              <div className={styles.adImage}>
                <Image src="/images/serio/restaurant-cafe.webp" alt="" fill sizes="(max-width: 700px) 30vw, 18vw" />
                <span>GOOD FOOD,<br />CLOSE TO HOME.</span>
              </div>
              <div className={styles.adCaption}>A small moment, worth making time for.</div>
              <b className={styles.adButton}>EXPLORE MENU <i aria-hidden="true">↗</i></b>
            </div>
            <div className={styles.searchAd}>
              <span className={styles.searchLabel}>SEARCH PLACEMENT / PREVIEW</span>
              <b>Find your new favourite table</b>
              <span>Local dining · Sample creative</span>
              <i className={styles.searchRule} />
              <i className={styles.searchRuleShort} />
              <b className={styles.searchAction}>View menu <i aria-hidden="true">↗</i></b>
            </div>
          </div>
          <span className={styles.visualTag}>ILLUSTRATIVE AD FORMATS / NO RESULTS SHOWN</span>
        </div>
      )}

      {kind === "social" && (
        <div className={styles.socialScene}>
          <div className={styles.sceneHeading}>
            <span>CONTENT STUDIO</span>
            <b>WEEK / 01</b>
          </div>
          <div className={styles.contentBoard}>
            <div className={styles.calendar}>
              <div className={styles.calendarTitle}><b>Publishing calendar</b><span>JUNE / SAMPLE</span></div>
              <div className={styles.calendarDays}><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span></div>
              <div className={styles.calendarGrid}>
                {["MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day, index) => (
                  <div key={day}>
                    <span>{String(index + 9).padStart(2, "0")}</span>
                    <i data-post={index % 2 === 0 || undefined} />
                  </div>
                ))}
              </div>
              <div className={styles.calendarLegend}><i /> Planned post <i /> Story</div>
            </div>
            <div className={styles.feedPreview}>
              <div className={styles.feedTop}><i /> FIELD HOUSE <span>•••</span></div>
              <div className={styles.feedImage}>
                <Image src="/images/serio/restaurant-cafe.webp" alt="" fill sizes="(max-width: 700px) 24vw, 14vw" />
                <span>THE EVERYDAY<br />RITUAL.</span>
              </div>
              <div className={styles.feedActions}>♡ &nbsp; ◯ &nbsp; ↗ <span>CONTENT PREVIEW</span></div>
            </div>
          </div>
          <span className={styles.visualTag}>PLAN / CREATE / PUBLISH</span>
        </div>
      )}

      {kind === "influencers" && (
        <div className={styles.creatorScene}>
          <div className={styles.sceneHeading}>
            <span>LOCAL CREATOR / STORY FRAME</span>
            <b><i className={styles.recordDot} /> REC</b>
          </div>
          <div className={styles.creatorStage}>
            <div className={styles.creatorScreen}>
              <Image
                src="/images/serio/creator-portrait.webp"
                alt=""
                fill
                sizes="(max-width: 700px) 38vw, 24vw"
              />
              <span className={styles.cameraCorners} aria-hidden="true" />
              <span className={styles.creatorRecording} aria-hidden="true">
                <i /> 00:12 / RECORDING
              </span>
              <span className={styles.creatorCaption}>A LOCAL SPOT<br />WORTH SHARING</span>
            </div>
            <div className={styles.creatorBrief}>
              <span className={styles.briefLabel}>COLLABORATION BRIEF</span>
              <b>Creator × neighbourhood café</b>
              <p>One visit. A point of view. A story made for their audience.</p>
              <span className={styles.briefTag}>ILLUSTRATIVE / NOT A CLIENT CAMPAIGN</span>
            </div>
          </div>
          <span className={styles.visualTag}>DISCOVER / BRIEF / COORDINATE</span>
        </div>
      )}

      {kind === "branding" && (
        <div className={styles.brandScene}>
          <div className={styles.sceneHeading}>
            <span>IDENTITY SYSTEM</span>
            <b>CONCEPT / 01</b>
          </div>
          <div className={styles.brandBoard}>
            <div className={styles.brandPackage}>
              <span>GOOD FORM</span>
              <b>OAT<br />CRUNCH</b>
              <i>SMALL BATCH / CONCEPT</i>
            </div>
            <div className={styles.brandSleeve}>
              <span>GF / 01</span>
              <b>GOOD<br />FORM</b>
              <i>PACKAGING STUDY</i>
            </div>
            <div className={styles.brandCard}>
              <span className={styles.brandMark}>gf.</span>
              <b>GOOD FORM</b>
              <small>IDENTITY / TYPE / COLOUR</small>
            </div>
            <div className={styles.brandPalette}>
              <i /><i /><i /><i />
              <span>PALETTE / TYPE / PRINT</span>
            </div>
          </div>
          <span className={styles.visualTag}>ORIGINAL CONCEPT / NOT CLIENT WORK</span>
        </div>
      )}

      {kind === "seo" && (
        <div className={styles.localSearch}>
          <div className={styles.sceneHeading}>
            <span>LOCAL DISCOVERY</span>
            <b>PROFILE / PREVIEW</b>
          </div>
          <div className={styles.searchBar}><i aria-hidden="true" /><span>nearby places and services</span><b>⌕</b></div>
          <div className={styles.localResults}>
            <div className={styles.mapPanel}>
              <span className={styles.mapStreetOne} /><span className={styles.mapStreetTwo} />
              <span className={styles.mapStreetThree} /><span className={styles.mapPark} />
              <i className={styles.mapPin}>•</i>
              <span className={styles.mapLabel}>YOUR AREA</span>
            </div>
            <div className={styles.businessProfile}>
              <span className={styles.profileLabel}>BUSINESS PROFILE / SAMPLE</span>
              <b>Neighbourhood studio</b>
              <span>Hours · Location · Contact</span>
              <i />
              <small>Reviews, clearly managed</small>
              <div className={styles.replyPreview}><b>OWNER RESPONSE</b><span>Thoughtful replies build trust.</span></div>
            </div>
          </div>
          <span className={styles.visualTag}>ILLUSTRATIVE SEARCH / EXAMPLE ONLY</span>
        </div>
      )}

      {kind === "analytics" && (
        <div className={styles.analytics}>
          <div className={styles.analyticsHeader}>
            <span>GROWTH OVERVIEW</span>
            <b>ILLUSTRATIVE DATA / SAMPLE ONLY</b>
          </div>
          <div className={styles.analyticsBody}>
            <div className={styles.analyticsTitle}>
              <b>Channel performance</b>
              <span>Sample view · no business results</span>
            </div>
            <div className={styles.analyticsChart}>
              <div className={styles.chartAxis}><i /><i /><i /><i /></div>
              <div className={styles.chartBars}>
                {[44, 64, 51, 82, 57, 91, 70, 96, 62, 78, 53, 86].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
              <svg viewBox="0 0 360 120" aria-hidden="true">
                <path d="M5 95 39 82 68 88 102 56 136 68 166 48 198 61 227 30 260 40 291 15 324 25 355 8" />
              </svg>
            </div>
            <div className={styles.analyticsLegend}><i /> Channel activity <i /> Directional trend</div>
          </div>
          <span className={styles.visualTag}>ILLUSTRATIVE DASHBOARD / SAMPLE DATA</span>
        </div>
      )}

      {kind === "snack" && (
        <div className={styles.fmcgScene}>
          <div className={styles.sceneHeading}>
            <span>RETAIL / FMCG</span>
            <b>ILLUSTRATIVE PACKAGING</b>
          </div>
          <div className={styles.snackLineup}>
            <div className={styles.snackPack}>
              <span>GOOD FORM / 01</span>
              <b>OAT<br />CRUNCH</b>
              <i>ROASTED / SAVOURY</i>
            </div>
            <div className={`${styles.snackPack} ${styles.snackPackOrange}`}>
              <span>GOOD FORM / 02</span>
              <b>CHILLI<br />LIME</b>
              <i>BRIGHT / BOLD / CONCEPT</i>
            </div>
            <div className={`${styles.snackPack} ${styles.snackPackDark}`}>
              <span>GOOD FORM / 03</span>
              <b>SEED<br />MIX</b>
              <i>EVERYDAY / ENERGY</i>
            </div>
          </div>
          <div className={styles.fmcgFooter}><span>PACKAGING SYSTEM / CONCEPT 01</span><span>NOT A CLIENT PROJECT</span></div>
        </div>
      )}
    </div>
  );
}
