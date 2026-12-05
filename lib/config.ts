export const SITE = {
  name: "Serio",
  nameAccent: "Social",
  slogan: "You run the business. We run the ads.",
  tagline:
    "We build high-speed lead capture systems, run your paid media, and install physical NFC integrations for clinics, cafes, gyms, and local brands.",

  // TODO: create a form at https://formspree.io, then paste its endpoint here.
  // It looks like "https://formspree.io/f/xxxxabcd". The <IntakeForm> component
  // (embedded on the homepage at #audit and on the Contact page) posts straight here.
  formspreeEndpoint: "https://formspree.io/f/mbdnkwen",

  // TODO: your Cal.com booking link, e.g. "https://cal.com/serio-social/audit".
  // Once someone submits the form successfully, they're redirected here automatically.
  calUrl: "https://cal.com/serio-social/growth-audit",

  emails: {
    hello: "hello@serio.social", // general inbox + support
    office: "office@serio.social", // reaches Krishna directly
    kaneeshka: "kaneeshka@serio.social", // reaches Kaneeshka (sales) directly
  },
  phone: "+91 95199 42008",
  phoneHref: "tel:+919519942008",
  whatsappUrl: "https://wa.me/916394369586",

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
