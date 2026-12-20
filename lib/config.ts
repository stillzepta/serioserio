export const SITE = {
  name: "Serio",
  nameAccent: "Social",
  slogan: "One partner. A complete growth ecosystem.",
  tagline:
    "We connect technology, creativity, marketing and intelligent automation to help businesses across industries grow.",

  // The Contact page's <IntakeForm> and the NFC enquiry form post to this endpoint.
  formspreeEndpoint: "https://formspree.io/f/mbdnkwen",

  // Shown as an optional booking link after a successful contact form submission.
  calUrl: "https://cal.com/serio-social/growth-audit",

  emails: {
    hello: "hello@serio.social", // general inbox + support
    office: "office@serio.social", // reaches Krishna directly
  },
  phone: "+91 95199 42008",
  phoneHref: "tel:+919519942008",
  whatsappUrl: "https://wa.me/919519942008",

  sisterCompany: {
    name: "Zyrohouse",
    url: "https://zyrohouse.com",
    blurb: "Our sister company, built for influencers and creators.",
  },
} as const;

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
