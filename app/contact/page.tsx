import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import BlobField from "@/components/BlobField";
import IntakeForm from "@/components/IntakeForm";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact — Serio.Social",
  description: "Reach Serio Social — general support, our director, or our sales team.",
};

const CONTACT_ROUTES = [
  {
    label: "General & support",
    desc: "Anything else — questions, existing client support, partnerships.",
    email: SITE.emails.hello,
  },
  {
    label: "Talk to the director",
    desc: "Reach Krishna Verma directly for strategy or partnership conversations.",
    email: SITE.emails.office,
  },
  {
    label: "Talk to sales",
    desc: "Reach Kaneeshka to talk through pricing and getting started.",
    email: SITE.emails.kaneeshka,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative pt-40 pb-16 px-6 max-w-7xl mx-auto">
        <BlobField variant="section" />
        <p className="text-signal text-sm font-semibold tracking-[0.2em] uppercase mb-4">Get in touch</p>
        <h1 className="font-display text-5xl md:text-6xl tracking-wide uppercase mb-6 max-w-3xl">Let&apos;s talk.</h1>
        <p className="text-lg text-gray-400 max-w-2xl">
          Fill out the form below and we&apos;ll route you straight to our calendar, or email the right person
          directly.
        </p>
      </section>

      <section className="px-6 max-w-7xl mx-auto pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {CONTACT_ROUTES.map((route) => (
            <div key={route.email} className="border border-white/10 bg-panel p-6">
              <p className="font-bold mb-2">{route.label}</p>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">{route.desc}</p>
              <a href={`mailto:${route.email}`} className="inline-flex items-center gap-2 text-signal text-sm font-semibold hover:underline">
                <Mail className="w-4 h-4" /> {route.email}
              </a>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-2 text-gray-400">
          <Phone className="w-4 h-4 text-teal" />
          <a href={SITE.phoneHref} className="hover:text-white transition-colors">
            {SITE.phone}
          </a>
        </div>
      </section>

      <section id="audit" className="px-6 max-w-3xl mx-auto pb-24 scroll-mt-24">
        <h2 className="font-display text-2xl md:text-3xl tracking-wide uppercase mb-6">Or start here.</h2>
        <IntakeForm />
      </section>
    </>
  );
}
