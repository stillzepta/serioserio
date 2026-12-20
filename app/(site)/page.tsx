import { JsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import type { CSSProperties } from "react";
import { BLOG_POSTS } from "@/lib/blog";
import { SITE } from "@/lib/config";
import {
  BUSINESS_PROBLEMS,
  DIFFERENTIATORS,
  ECOSYSTEM_STEPS,
  HOME_FAQ,
  HOME_SERVICES,
  INDUSTRIES,
  PROBLEM_GROUPS,
  SERVICE_GROUPS,
  WORKING_STEPS,
} from "@/components/home/data";
import HeroEcosystem from "@/components/home/HeroEcosystem";
import PrototypeVisual from "@/components/home/PrototypeVisual";
import {
  AccordionList,
  HomeMotion,
  IndustryExplorer,
  Reveal,
  ServiceExplorer,
  type AccordionItem,
  type IndustryOption,
  type ServiceTab,
} from "./home-interactions";
import styles from "./home.module.css";

export const metadata = pageMetadata(
  "/",
  "Serio Social — One partner. A complete ecosystem.",
  "Technology, creativity and intelligence working together to help businesses connect with customers and grow.",
);

const serviceById = new Map(HOME_SERVICES.map((service) => [service.id, service]));

const problemItems: AccordionItem[] = BUSINESS_PROBLEMS.map((problem, index) => {
  const service = serviceById.get(problem.service);

  return {
    id: problem.id,
    title: problem.title,
    kicker: PROBLEM_GROUPS[index],
    content: (
      <div className={styles.problemContent}>
        <PrototypeVisual name={problem.visual} label={problem.visualLabel} />
        <div>
          <h3>The problem</h3>
          <p>{problem.description}</p>
          <h3>How Serio helps</h3>
          <p>{problem.solution}</p>
          {service && (
            <Link href={service.route} className={styles.outlineCta}>
              {service.title} <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>
      </div>
    ),
  };
});

const serviceItems: ServiceTab[] = HOME_SERVICES.map((service) => ({
  id: service.id,
  title: service.title,
  group: service.group,
  panel: (
    <div className={styles.servicePanelContent}>
      <div className={styles.serviceScene}>
        <PrototypeVisual name={service.visual} label={service.visualLabel} decorative />
      </div>
      <div className={styles.serviceSummary}>
        <p>{service.description}</p>
        <p className={styles.serviceOutcome}>{service.outcome}</p>
        <Link href={service.route} className={styles.outlineCta}>
          Explore service <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  ),
}));

const industryItems: IndustryOption[] = INDUSTRIES.map((industry) => ({
  title: industry.title,
  challenge: industry.challenge,
  visual: (
    <PrototypeVisual name={industry.visual} label={industry.visualLabel} decorative />
  ),
  services: industry.services.flatMap((id) => {
    const service = serviceById.get(id);
    return service ? [{ title: service.title, href: service.route }] : [];
  }),
  solution: industry.solution,
  benefit: industry.benefit,
}));

const faqItems: AccordionItem[] = HOME_FAQ.map(([title, answer], index) => ({
  id: `question-${index + 1}`,
  title,
  content: <p>{answer}</p>,
}));

function Timeline({ steps, variant }: {
  steps: readonly (readonly [string, string])[];
  variant: "ecosystem" | "process";
}) {
  const process = variant === "process";

  return (
    <div
      className={`${styles.timeline} ${process ? styles.processSteps : styles.flow}`}
      data-home-reveal=""
      data-home-timeline={variant}
      style={{ "--step-count": steps.length } as CSSProperties}
    >
      {steps.map(([title, description], index) => (
        <div
          key={title}
          className={process ? styles.processStep : styles.flowStep}
          style={{ "--step": index } as CSSProperties}
        >
          <span className={styles.timelineMarker} aria-hidden="true" />
          <div className={styles.timelineCopy}>
            <span className={process ? styles.processNumber : styles.flowNumber}>0{index + 1}</span>
            <h4>{title}</h4>
            <p>{description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <HomeMotion>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: HOME_FAQ.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      }} />
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.inner}>
            <div className={styles.heroHeading}>
              <Reveal direction="heading">
                <h1 id="home-title">
                  Serious growth.
                  <br />
                  <em>Unusual thinking.</em>
                </h1>
              </Reveal>
            </div>
            <div className={styles.heroBottom}>
              <div className={styles.heroIntro}>
                <Reveal direction="up">
                  <p>
                    We bring technology, marketing and creative strategy together
                    to help businesses connect with customers and grow.
                  </p>
                  <div className={styles.heroActions}>
                    <Link href="/contact" className={styles.primaryCta}>
                      Let’s grow your business <span aria-hidden="true">↗</span>
                    </Link>
                    <Link href="#services" className={styles.secondaryCta}>
                      Explore our capabilities <span aria-hidden="true">↓</span>
                    </Link>
                  </div>
                </Reveal>
              </div>
              <div className={styles.heroVisual} aria-hidden="true">
                <HeroEcosystem />
              </div>
            </div>
          </div>
        </section>

        <div className={styles.marquee} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[0, 1].map((copy) => (
              <span className={styles.marqueeGroup} key={copy}>
                {HOME_SERVICES.map((service) => (
                  <span key={service.id}>{service.title}<i>✺</i></span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section id="problems" className={`${styles.section} ${styles.light}`}>
          <div className={styles.inner}>
            <Reveal direction="heading" className={styles.sectionHeading}>
              <h2>
                Your business has potential.
                <br />
                <em>What’s holding it back?</em>
              </h2>
            </Reveal>
            <AccordionList items={problemItems} variant="problem" initialOpen={0} />
            <Reveal className={styles.comesIn}>
              That’s where Serio <em>comes in.</em>
            </Reveal>
          </div>
        </section>

        <section id="services" className={`${styles.section} ${styles.dark}`}>
          <div className={styles.inner}>
            <Reveal direction="heading" className={styles.sectionHeading}>
              <h2>
                One partner.
                <br />
                <em>A complete ecosystem.</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className={styles.sectionLead}>
                Technology, creativity and intelligence. Working together for your business.
              </p>
            </Reveal>
            <ServiceExplorer groups={[...SERVICE_GROUPS]} items={serviceItems} />
          </div>
        </section>

        <section id="solutions" className={`${styles.section} ${styles.light}`}>
          <div className={styles.inner}>
            <Reveal direction="heading" className={styles.sectionHeading}>
              <h2>
                Your business is unique.
                <br />
                <em>Your solution should be too.</em>
              </h2>
            </Reveal>
            <IndustryExplorer items={industryItems} />
            <section id="ecosystem" className={styles.flowSection} aria-labelledby="flow-heading">
              <Reveal>
                <h3 id="flow-heading" className={styles.subheading}>How it all works together.</h3>
              </Reveal>
              <Timeline steps={ECOSYSTEM_STEPS} variant="ecosystem" />
            </section>
          </div>
        </section>

        <section id="why" className={`${styles.section} ${styles.dark}`}>
          <div className={styles.inner}>
            <Reveal direction="heading" className={styles.sectionHeading}>
              <h2>
                Not just an agency.
                <br />
                <em>Your growth partner.</em>
              </h2>
            </Reveal>
            <div className={styles.whyGrid}>
              <Reveal direction="image" className={styles.whyVisual}>
                <PrototypeVisual name="why" label="Abstract business ecosystem diagram" />
              </Reveal>
              <div className={styles.differentiators}>
                {DIFFERENTIATORS.map(([title, description], index) => (
                  <Reveal key={title} className={styles.differentiator} delay={index * 100}>
                    <span className={styles.detailEyebrow}>0{index + 1}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <section className={styles.processSection} aria-labelledby="process-heading">
              <Reveal>
                <h3 id="process-heading" className={styles.subheading}>How we work.</h3>
              </Reveal>
              <Timeline steps={WORKING_STEPS} variant="process" />
            </section>
          </div>
        </section>

        <section id="journal" className={`${styles.section} ${styles.light}`}>
          <div className={styles.inner}>
            <Reveal direction="heading" className={styles.sectionHeading}>
              <h2>
                Good thinking.
                <br />
                <em>Better business.</em>
              </h2>
            </Reveal>
            <p className={styles.sectionLead}>
              Fresh perspectives on technology, creativity, marketing and the future of business.
            </p>
            <div className={styles.journalGrid}>
              {BLOG_POSTS.slice(0, 2).map((post, index) => (
                <Link
                  href={`/blog/${post.slug}`}
                  key={post.slug}
                  className={`${styles.journalCard} ${index === 0 ? styles.journalPrimary : ""}`}
                >
                  <Reveal direction="image" className={styles.journalVisual}>
                    <PrototypeVisual
                      name={index === 0 ? "j0" : "j1"}
                      label={
                        index === 0
                          ? "Illustrative snack packaging concept for a retail and FMCG article; not client work"
                          : `${post.category} editorial photograph`
                      }
                      decorative
                    />
                  </Reveal>
                  <span className={styles.journalCategory}>{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className={styles.readTime}>{post.readTime} <i aria-hidden="true">↗</i></span>
                </Link>
              ))}
            </div>
            <Link href="/blog" className={styles.outlineCta}>
              Explore all insights <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section id="faq" className={`${styles.section} ${styles.light} ${styles.faqSection}`}>
          <div className={styles.inner}>
            <Reveal direction="heading" className={styles.sectionHeading}>
              <h2>
                A few things you
                <br />
                <em>might be wondering.</em>
              </h2>
            </Reveal>
            <AccordionList items={faqItems} />
            <div className={styles.faqCta}>
              <span>Still curious?</span>
              <Link href="/contact" className={styles.outlineCta}>
                Talk to us <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </HomeMotion>

      <div className={styles.mobileActions} aria-label="Quick contact">
        <Link href="/contact" className={styles.primaryCta}>
          Let’s talk business <span aria-hidden="true">↗</span>
        </Link>
        <a
          href={SITE.whatsappUrl}
          className={styles.secondaryCta}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Serio on WhatsApp"
        >
          WhatsApp
        </a>
      </div>
    </>
  );
}
