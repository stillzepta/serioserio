import { SERVICES, type Service, type ServiceId } from "@/lib/services";

export const SERVICE_GROUPS = [
  "Technology & Infrastructure",
  "Marketing & Creative",
  "Growth & Intelligence",
] as const;

export type HomeService = Service;

export const HOME_SERVICES: HomeService[] = SERVICES;

export interface BusinessProblem {
  id: string;
  title: string;
  description: string;
  solution: string;
  service: ServiceId;
  visual: string;
  visualLabel: string;
}

export const BUSINESS_PROBLEMS: BusinessProblem[] = [
  {
    id: "visibility",
    title: "Customers aren’t finding you.",
    description:
      "People search before they visit. If your business is hard to find, they choose someone else.",
    solution:
      "Local SEO, search-friendly websites and targeted media put you in front of them.",
    service: "seo",
    visual: "p0",
    visualLabel: "Illustrative local map and business profile search mockup",
  },
  {
    id: "conversion",
    title: "Attention isn’t turning into sales.",
    description:
      "Visitors arrive, look around and leave without acting.",
    solution:
      "Clear websites and direct ordering make it easy for visitors to take action.",
    service: "web",
    visual: "p1",
    visualLabel: "Illustrative responsive restaurant storefront and mobile ordering page",
  },
  {
    id: "brand-identity",
    title: "Your brand doesn’t reflect your potential.",
    description:
      "A generic look is easy to forget and hard to trust.",
    solution:
      "Identity, design and creative production that show what you’re really like.",
    service: "branding",
    visual: "p2",
    visualLabel: "Original concept brand identity, packaging, stationery and color palette; not client work",
  },
  {
    id: "operations",
    title: "Manual work is slowing you down.",
    description:
      "Repeated replies and admin eat the time you need for customers.",
    solution:
      "Chatbots, WhatsApp and workflow automation take on the repetitive work.",
    service: "ai",
    visual: "p3",
    visualLabel: "Illustrative customer question answered by an assistant, with a team handoff when needed",
  },
  {
    id: "connectivity",
    title: "Your online and offline efforts feel disconnected.",
    description:
      "Your shop, website and socials tell different stories.",
    solution:
      "NFC, signage and digital channels linked into one customer journey.",
    service: "nfc",
    visual: "p4",
    visualLabel: "NFC café stand beside a smartphone displaying an example digital menu",
  },
  {
    id: "growth",
    title: "You don’t know what’s actually working.",
    description:
      "Without clear data, it’s hard to know what is worth repeating.",
    solution:
      "Dashboards, tracking and strategy that make results understandable.",
    service: "analytics",
    visual: "p5",
    visualLabel: "Illustrative channel activity dashboard with sample data, not business results",
  },
];

export interface Industry {
  title: string;
  visual: string;
  visualLabel: string;
  challenge: string;
  services: ServiceId[];
  solution: string;
  benefit: string;
}

export const INDUSTRIES: Industry[] = [
  {
    title: "Restaurants & cafés",
    visual: "i0",
    visualLabel: "Warm restaurant interior with tables and seating",
    challenge: "Orders and loyalty drift to marketplaces.",
    services: ["web", "nfc", "social", "seo"],
    solution:
      "A branded ordering page, tap-to-menu stands and a steady social presence work as one loop.",
    benefit: "More direct customer relationships.",
  },
  {
    title: "Retail & e-commerce",
    visual: "i1",
    visualLabel: "Clothing boutique interior and retail displays",
    challenge: "Foot traffic and online shopping aren’t connected.",
    services: ["web", "ads", "offline", "analytics"],
    solution:
      "A storefront, local campaigns and in-store touchpoints that point to each other.",
    benefit: "A clearer view of what brings shoppers in.",
  },
  {
    title: "Healthcare & wellness",
    visual: "i2",
    visualLabel: "Healthcare professional using a smartphone",
    challenge: "Patients choose providers they can find and trust online.",
    services: ["seo", "web", "social", "ai"],
    solution:
      "Local search, a clear website and automated enquiry replies.",
    benefit: "Easier discovery and quicker responses.",
  },
  {
    title: "Education",
    visual: "i3",
    visualLabel: "Teacher addressing students in a classroom",
    challenge: "Families compare options before they enquire.",
    services: ["web", "ads", "social", "ai"],
    solution:
      "Enrolment pages, targeted outreach and clear answers to common questions.",
    benefit: "A smoother path from interest to enquiry.",
  },
  {
    title: "Real estate",
    visual: "i4",
    visualLabel: "Glass office buildings viewed from below",
    challenge: "Customers need timely answers while exploring listings.",
    services: ["web", "ads", "ai", "analytics"],
    solution:
      "Listing pages, campaigns and helpful customer communication.",
    benefit: "Fewer missed enquiries.",
  },
  {
    title: "Professional services",
    visual: "i5",
    visualLabel: "Colleagues collaborating around a laptop",
    challenge: "Credibility is built before the first call.",
    services: ["branding", "web", "seo", "social"],
    solution:
      "A sharp identity, a credible website and a steady presence.",
    benefit: "A stronger first impression.",
  },
];

export const ECOSYSTEM_STEPS = [
  ["Build", "Websites, brand and systems."],
  ["Attract", "Search, media, social and creators."],
  ["Convert", "Clear paths to enquire or order."],
  ["Automate", "Customer replies and routine workflows that run consistently."],
  ["Optimize", "Data shows what to repeat."],
] as const;

export const WORKING_STEPS = [
  ["Discover", "Understand your business, customers and goals."],
  ["Strategize", "Choose the right mix of services."],
  ["Execute", "Build, launch and connect."],
  ["Optimize", "Measure, learn and refine."],
] as const;

export const DIFFERENTIATORS = [
  [
    "One connected ecosystem.",
    "Web, marketing and technology planned together, not in silos.",
  ],
  [
    "Business-first thinking.",
    "We start with your goals, then choose the tools.",
  ],
  [
    "Technology meets creativity.",
    "Engineering and design working side by side.",
  ],
  [
    "Growth you can understand.",
    "Plain-language reporting on what’s working.",
  ],
] as const;

export const HOME_FAQ = [
  [
    "What kind of businesses do you work with?",
    "We design solutions for businesses across industries, including restaurants, retail, healthcare, education, real estate and professional services.",
  ],
  [
    "Can I choose individual services?",
    "Yes. Services can be chosen individually or combined into one plan.",
  ],
  [
    "How much do your services cost?",
    "Pricing depends on the scope and mix of services. Share your goals and we’ll discuss options.",
  ],
  [
    "Do you work with small businesses?",
    "Small businesses are welcome. We shape the scope to fit what you need.",
  ],
  [
    "Do you provide ongoing support?",
    "We can discuss ongoing support for services such as websites, social media and campaigns, depending on your needs.",
  ],
  [
    "How do I get started?",
    "Start with a conversation. Tell us about your business and goals, and we’ll suggest where to begin.",
  ],
] as const;

export const PROBLEM_GROUPS = [
  "Visibility",
  "Conversion",
  "Brand Identity",
  "Operations",
  "Connectivity",
  "Growth",
] as const;

export const HOME_ARTICLE_CATEGORIES = [
  "Business & Growth",
  "Technology & AI",
  "Marketing & SEO",
  "Branding & Creativity",
  "Social Media & Culture",
  "Industry Insights",
] as const;
