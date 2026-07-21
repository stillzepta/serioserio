import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroArt from "@/components/HeroArt";
import BlobField from "@/components/BlobField";
import FaqAccordion, { type FaqEntry } from "@/components/FaqAccordion";
import IntakeForm from "@/components/IntakeForm";
import { SERVICES } from "@/lib/services";
import { BLOG_POSTS } from "@/lib/blog";
import { SITE } from "@/lib/config";

const FAQS: FaqEntry[] = [
  {
    question: "How much does your infrastructure cost?",
    answer:
      "We build custom systems, not generic packages. Costs depend entirely on your current scale and foot traffic. We scope this out during your initial growth audit — no obligation.",
  },
  {
    question: "We already have a marketing agency. Why do we need you?",
    answer:
      "We partner with existing marketing teams. They handle your daily social posts; we install the physical NFC technology and lead capture pipelines that actually convert that traffic into revenue.",
  },
  {
    question: "How exactly does the NFC tech work for clinics?",
    answer:
      "We install a custom physical stand or card at your reception. A patient taps their smartphone on it, and it instantly routes them to leave a 5-star Google review or book their next slot. Zero apps required.",
  },
  {
    question: "What's the difference between the audit and actually working together?",
    answer:
      "The audit is a short, free call where we map your current setup and flag the fastest wins. If it makes sense to work together afterward, we'll scope a plan — no pressure either way.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Audit",
    desc: "We map your current site, ads, and reviews pipeline, and flag exactly where you're losing leads.",
  },
  {
    step: "02",
    title: "Build",
    desc: "We build the infrastructure — site, NFC touchpoints, ad accounts — engineered around your business.",
  },
  {
    step: "03",
    title: "Scale",
    desc: "We run and optimize your campaigns, and you watch booked appointments show up on your calendar.",
  },
];

const WHO_WE_HELP = [
  { name: "Snack & FMCG brands", desc: "Retail visibility, on-ground audits, and consumer trust at the shelf.", href: "/blog/snack-brand-india" },
  { name: "Gyms", desc: "Turn a finished session into a rebooking or renewal, right at the desk.", href: "/blog/gyms-clinics-cafes" },
  { name: "Clinics", desc: "Build trust and book follow-ups before the patient walks out.", href: "/blog/gyms-clinics-cafes" },
  { name: "Cafes", desc: "Turn a good first visit into a review and a repeat customer.", href: "/blog/gyms-clinics-cafes" },
];

const ACCENT_CLASSES = {
  signal: "text-signal border-signal/30 bg-signal/10",
  teal: "text-teal border-teal/30 bg-teal/10",
  blush: "text-blush border-blush/30 bg-blush/10",
} as const;

const ICON_BG_CLASSES = {
  signal: "bg-signal/10 border-signal/20",
  teal: "bg-teal/10 border-teal/20",
  blush: "bg-blush/10 border-blush/20",
} as const;

const ICON_TEXT_CLASSES = {
  signal: "text-signal",
  teal: "text-teal",
  blush: "text-blush",
} as const;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-40 pb-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center overflow-hidden">
        <BlobField variant="hero" />
        <div>
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-8 text-gray-400">
            <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
            Accepting new clients this quarter
          </div>
          <h1 className="font-display text-6xl md:text-7xl tracking-wide mb-6 leading-[0.95] uppercase">
            <span className="text-blush">You run the business.</span>
            <br className="hidden sm:block" /> <span className="text-blush/50">We run the ads.</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-lg mb-10">{SITE.tagline}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#audit"
              className="bg-signal text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-white transition-colors inline-flex items-center justify-center gap-2"
            >
              Initiate Growth Audit <ArrowRight className="w-5 h-5" />
            </a>
            <Link
              href="/services"
              className="border border-white/20 px-8 py-4 rounded-lg font-bold text-lg hover:border-white/40 transition-colors inline-flex items-center justify-center gap-2 text-gray-300"
            >
              View Services
            </Link>
          </div>
          <p className="text-xs text-gray-600 mt-4">
            Free intro call. Submit the form below and you land straight on our calendar.
          </p>
        </div>

        <div className="flex justify-center lg:justify-end animate-float">
          <HeroArt className="w-full max-w-md" />
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section id="services" className="relative py-24 px-6 bg-panel border-y border-white/5 overflow-hidden">
        <BlobField variant="section" />
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
            <h2 className="font-display text-3xl md:text-5xl tracking-wide uppercase">Core Capabilities.</h2>
            <Link href="/services" className="text-signal text-sm font-semibold inline-flex items-center gap-1 hover:underline">
              View all services <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.slug}
                  className="border border-white/10 bg-ink rounded-2xl p-8 hover:border-signal/50 transition-colors group"
                >
                  <div className={`mb-6 w-14 h-14 rounded-xl border flex items-center justify-center ${ICON_BG_CLASSES[service.accent]}`}>
                    <Icon className={`w-7 h-7 ${ICON_TEXT_CLASSES[service.accent]}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-signal transition-colors">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{service.short}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHO WE HELP */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="font-display text-3xl md:text-5xl tracking-wide uppercase mb-4">Who we help.</h2>
        <p className="text-gray-400 max-w-xl mb-14">
          Different businesses, same underlying problem: great product or service, no system turning visitors into
          customers who come back.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHO_WE_HELP.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group border border-white/10 rounded-2xl p-6 hover:border-teal/40 hover:bg-panel transition-colors"
            >
              <h3 className="font-bold mb-2 group-hover:text-teal transition-colors">{item.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 px-6 bg-panel border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl tracking-wide uppercase mb-16">How it runs.</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {PROCESS.map((item) => (
              <div key={item.step}>
                <p className="text-signal text-sm font-bold tracking-widest mb-4">{item.step}</p>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <h2 className="font-display text-3xl md:text-5xl tracking-wide uppercase mb-3">From the blog.</h2>
            <p className="text-gray-400 max-w-lg">Notes from retail counters, gym receptions, and clinic waiting rooms.</p>
          </div>
          <Link href="/blog" className="text-signal text-sm font-semibold inline-flex items-center gap-1 hover:underline">
            Read all posts <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group border border-white/10 bg-panel rounded-2xl p-8 hover:border-white/20 transition-colors flex flex-col"
            >
              <span
                className={`inline-block self-start text-xs font-semibold tracking-wide uppercase border rounded-full px-3 py-1 mb-6 ${ACCENT_CLASSES[post.accent]}`}
              >
                {post.category}
              </span>
              <h3 className="text-xl font-bold mb-3 leading-snug group-hover:text-signal transition-colors">{post.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">{post.excerpt}</p>
              <span className="mt-auto text-sm text-gray-500">{post.readTime}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="relative py-24 px-6 bg-panel border-y border-white/5 overflow-hidden">
        <BlobField variant="section" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl tracking-wide uppercase mb-3">Meet the people behind it.</h2>
            <p className="text-gray-400 max-w-md">
              Krishna Verma runs the systems, Kaneeshka runs client relationships — no account managers, no
              hand-offs.
            </p>
          </div>
          <Link
            href="/about"
            className="bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-signal transition-colors inline-flex items-center gap-2 whitespace-nowrap"
          >
            About us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl tracking-wide uppercase mb-12 text-center">Frequently asked questions.</h2>
        <FaqAccordion items={FAQS} />
      </section>

      {/* AUDIT FORM */}
      <section id="audit" className="py-24 px-6 max-w-3xl mx-auto scroll-mt-24">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl tracking-wide uppercase mb-6">Ready to stop guessing?</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Tell us about your business. We&apos;ll come back with exactly where you&apos;re leaking leads — and how
            to fix it.
          </p>
        </div>
        <IntakeForm />
      </section>
    </>
  );
}
