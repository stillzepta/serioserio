import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import BlobField from "@/components/BlobField";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "About — Serio.Social",
  description: "The story behind Serio Social, and the two people running it.",
};

const TEAM = [
  {
    name: "Krishna Verma",
    role: "Founder & Director",
    bio: "Krishna has been building B2B growth and ad systems since March 2023 — running paid media, building lead pipelines, and figuring out what actually gets local and B2B businesses more customers. In May 2025 he founded Zyrohouse, a platform for creators and influencers, before starting Serio Social to bring the same hands-on, systems-first approach to businesses that need real infrastructure, not just a marketing calendar.",
    focus: ["Business development", "Paid media strategy", "Systems & automation"],
    email: SITE.emails.office,
  },
  {
    name: "Kaneeshka",
    role: "Sales Development Representative",
    bio: "Leads outbound acquisition and client relations, bridging the gap between traditional business operations and Serio Social's digital systems. Usually the first person you'll talk to.",
    focus: ["Outbound acquisition", "Client relations", "Onboarding"],
    email: SITE.emails.kaneeshka,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-40 pb-20 px-6 max-w-7xl mx-auto">
        <BlobField variant="section" />
        <p className="text-signal text-sm font-semibold tracking-[0.2em] uppercase mb-4">About us</p>
        <h1 className="font-display text-5xl md:text-6xl tracking-wide uppercase mb-6 max-w-3xl">
          We started this the same way we tell you to start.
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl">
          Serio Social exists because good businesses keep losing customers to bad infrastructure — not bad products.
          We build the systems in between.
        </p>
      </section>

      <section className="px-6 max-w-4xl mx-auto pb-20">
        <div className="border border-white/10 bg-panel p-8 md:p-10 space-y-4 text-gray-400 leading-relaxed">
          <p>
            It started in <span className="text-white font-semibold">March 2023</span>, running business
            development and paid ads for local and B2B clients — learning, campaign by campaign, exactly where most
            marketing spend quietly leaks out before it ever becomes a customer.
          </p>
          <p>
            In <span className="text-white font-semibold">May 2025</span>, that turned into{" "}
            <span className="text-white font-semibold">Zyrohouse</span>, a platform built for creators and
            influencers. Serio Social is the next step: the same focus, applied to the businesses behind the
            counter — clinics, cafes, gyms, and brands that need real systems, not just another social calendar.
          </p>
        </div>
      </section>

      {/* TEAM */}
      <section className="px-6 max-w-7xl mx-auto pb-24">
        <h2 className="font-display text-3xl md:text-4xl tracking-wide uppercase mb-12">The people running it.</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {TEAM.map((member) => (
            <div key={member.name} className="border border-white/10 bg-panel p-8 md:p-10">
              <div className="w-16 h-16 rounded-full border border-signal/40 bg-ink flex items-center justify-center font-display text-xl text-signal mb-8">
                {member.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
              <p className="text-signal text-sm font-semibold tracking-wide uppercase mb-6">{member.role}</p>
              <p className="text-gray-400 leading-relaxed mb-6">{member.bio}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {member.focus.map((tag) => (
                  <span key={tag} className="text-xs text-gray-500 border border-white/10 px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <a href={`mailto:${member.email}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                {member.email}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* SISTER COMPANY */}
      <section className="px-6 max-w-7xl mx-auto pb-24">
        <div className="relative border border-teal/30 bg-panel p-8 md:p-12 overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-teal/10 rounded-full blur-3xl pointer-events-none" />
          <p className="text-teal text-sm font-semibold tracking-[0.2em] uppercase mb-4">Sister company</p>
          <h2 className="font-display text-3xl md:text-4xl tracking-wide uppercase mb-4">Zyrohouse</h2>
          <p className="text-gray-400 max-w-2xl mb-6 leading-relaxed">
            {SITE.sisterCompany.blurb} If you&apos;re a creator or influencer rather than a local business or brand,
            Zyrohouse is the better fit — same team, same standards, built for a different kind of growth.
          </p>
          <a
            href={SITE.sisterCompany.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-teal font-semibold hover:underline"
          >
            Visit zyrohouse.com <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto text-center border-t border-white/5">
        <h2 className="font-display text-3xl md:text-5xl tracking-wide uppercase mb-6">Want to work together?</h2>
        <p className="text-gray-400 max-w-xl mx-auto mb-10">Tell us about your business — it takes two minutes.</p>
        <Link
          href="/contact#audit"
          className="bg-signal text-black px-8 py-4 font-bold text-lg hover:bg-white transition-colors inline-flex items-center justify-center gap-2"
        >
          Initiate Growth Audit <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </>
  );
}
