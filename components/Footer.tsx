import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/config";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-14 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[1.2fr_1fr_1fr_1fr] gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <Logo className="w-7 h-7" />
            <span className="font-display text-xl tracking-wide uppercase">
              {SITE.name}
              <span className="text-signal">.</span>
              {SITE.nameAccent}
            </span>
          </div>
          <p className="text-gray-500 text-sm max-w-xs mb-4">{SITE.slogan}</p>
          <a
            href={SITE.sisterCompany.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-teal text-sm font-semibold hover:underline"
          >
            {SITE.sisterCompany.name}.com — for influencers <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div>
          <p className="text-gray-600 uppercase text-xs mb-3 tracking-wider font-semibold">Navigate</p>
          <div className="flex flex-col gap-2 text-sm text-gray-400">
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <p className="text-gray-600 uppercase text-xs mb-3 tracking-wider font-semibold">Contact</p>
          <div className="flex flex-col gap-2 text-sm text-gray-400">
            <a href={SITE.phoneHref} className="hover:text-white transition-colors">
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.emails.hello}`} className="hover:text-white transition-colors">
              {SITE.emails.hello}
            </a>
          </div>
        </div>

        <div>
          <p className="text-gray-600 uppercase text-xs mb-3 tracking-wider font-semibold">Talk to someone</p>
          <div className="flex flex-col gap-2 text-sm text-gray-400">
            <a href={`mailto:${SITE.emails.office}`} className="hover:text-white transition-colors">
              Krishna (Director)
            </a>
            <a href={`mailto:${SITE.emails.kaneeshka}`} className="hover:text-white transition-colors">
              Kaneeshka (Sales)
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 text-xs text-gray-600 text-center">
        © {new Date().getFullYear()} SERIO SOCIAL. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
}
