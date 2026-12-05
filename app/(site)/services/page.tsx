import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlobField from "@/components/BlobField";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/config";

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

export const metadata: Metadata = {
  title: "Services — Serio.Social",
  description:
    "Web infrastructure, NFC tech, paid media, social handling, influencer collabs, and offline marketing — everything Serio Social runs so you don't have to.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-40 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
        <BlobField variant="section" />
        <p className="text-signal text-sm font-semibold tracking-[0.2em] uppercase mb-4">What we run</p>
        <h1 className="font-display text-5xl md:text-6xl tracking-wide uppercase mb-6 max-w-3xl">
          Every system between your business and your next customer.
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl">{SITE.slogan} Here&apos;s everything that covers, in detail.</p>
      </section>

      <section className="px-6 max-w-7xl mx-auto pb-24">
        <div className="divide-y divide-white/10 border-y border-white/10">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.slug}
                id={service.slug}
                className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-16 py-14 scroll-mt-24"
              >
                <div className="md:w-40">
                  <div className={`w-14 h-14 rounded-xl border flex items-center justify-center ${ICON_BG_CLASSES[service.accent]}`}>
                    <Icon className={`w-7 h-7 ${ICON_TEXT_CLASSES[service.accent]}`} />
                  </div>
                </div>
                <div className="max-w-2xl">
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{service.title}</h2>
                  <p className="text-gray-400 leading-relaxed mb-4">{service.detail}</p>
                  <p className="text-sm text-gray-600">
                    <span className="text-gray-500 font-semibold">Good for —</span> {service.goodFor}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto text-center border-t border-white/5">
        <h2 className="font-display text-3xl md:text-5xl tracking-wide uppercase mb-6">Not sure what you need?</h2>
        <p className="text-gray-400 max-w-xl mx-auto mb-10">
          That&apos;s what the audit is for. We&apos;ll tell you exactly which systems will move the needle first.
        </p>
        <Link
          href="/contact#audit"
          className="bg-signal text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-white transition-colors inline-flex items-center justify-center gap-2"
        >
          Initiate Growth Audit <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </>
  );
}
