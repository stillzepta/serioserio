export interface ServiceOffering {
  title: string;
  description: string;
}

export type ServiceId =
  | "web"
  | "nfc"
  | "ai"
  | "ads"
  | "social"
  | "influencers"
  | "branding"
  | "offline"
  | "seo"
  | "analytics";

export interface Service {
  id: ServiceId;
  slug: string;
  route: string;
  title: string;
  group: number;
  headline: string;
  description: string;
  offerings: ServiceOffering[];
  benefits: string[];
  outcome: string;
  visual: string;
  visualLabel: string;
  legacyAnchor: string;
}

export const SERVICES: Service[] = [
  {
    id: "web",
    slug: "web-infrastructure",
    route: "/services/web-infrastructure",
    title: "Web Infrastructure",
    group: 0,
    headline: "A digital front door that works.",
    description:
      "Websites and storefronts built for speed, clarity and action, from landing pages to direct ordering.",
    offerings: [
      { title: "Business websites", description: "Clear, fast sites that present your business and invite enquiries." },
      { title: "Landing pages", description: "Focused pages for a campaign, an offer or a launch." },
      { title: "E-commerce storefronts", description: "Online shops where customers can browse and buy." },
      {
        title: "Direct-ordering experiences",
        description: "Branded ordering pages without marketplace commission. Gateway fees may apply.",
      },
      { title: "Website maintenance", description: "Updates, fixes and care so your site stays current." },
    ],
    benefits: [
      "A professional presence customers can trust",
      "Easier paths to enquire, book or order",
      "Less reliance on marketplaces for orders",
      "A foundation other services plug into",
    ],
    outcome: "Customers can find, trust and act on your business.",
    visual: "web",
    visualLabel: "Illustrative responsive restaurant storefront and mobile ordering page",
    legacyAnchor: "web-infrastructure",
  },
  {
    id: "nfc",
    slug: "nfc",
    route: "/services/nfc",
    title: "NFC & Smart Technology",
    group: 0,
    headline: "Turn a tap into a customer moment.",
    description:
      "NFC cards and stands can connect physical touchpoints to configured online destinations such as menus, reviews and business profiles.",
    offerings: [
      { title: "Smart digital menus", description: "A tap can open a menu or ordering page on compatible devices." },
      { title: "Digital business cards", description: "Share a link to business contact details or a digital profile." },
      { title: "Review touchpoints", description: "Give customers a direct link to your chosen review page." },
      { title: "Contactless interactions", description: "Link a touchpoint to offers, bookings or information." },
    ],
    benefits: [
      "Standard web destinations can open without a dedicated app on compatible devices",
      "Physical spaces become digital entry points",
      "A destination may be updated without replacing the touchpoint, depending on its setup",
      "Works alongside your website and socials",
    ],
    outcome: "Your counter becomes a digital doorway.",
    visual: "nfc",
    visualLabel: "NFC café stand beside a smartphone displaying an example digital menu",
    legacyAnchor: "nfc-tech",
  },
  {
    id: "ai",
    slug: "ai-business-automation",
    route: "/services/ai-business-automation",
    title: "AI & Business Automation",
    group: 0,
    headline: "Let the routine run itself.",
    description:
      "Chatbots and automations that answer, follow up and organise work, so your team can focus on customers.",
    offerings: [
      { title: "AI chatbots", description: "Answer common questions on your website, day or night." },
      { title: "WhatsApp automation", description: "Send replies and confirmations automatically through WhatsApp." },
      { title: "Automated lead follow-ups", description: "Follow up with new enquiries without manual chasing." },
      { title: "Workflow automation", description: "Connect your tools and remove repetitive admin." },
    ],
    benefits: [
      "Faster responses to customers",
      "Less manual work for your team",
      "Fewer missed enquiries",
      "Processes that scale with you",
    ],
    outcome: "Less manual work, faster replies.",
    visual: "ai",
    visualLabel: "Illustrative workflow from website enquiry to assistant reply and team follow-up",
    legacyAnchor: "ai-business-automation",
  },
  {
    id: "ads",
    slug: "online-media-marketing",
    route: "/services/online-media-marketing",
    title: "Online Media Marketing",
    group: 1,
    headline: "Be seen by people already looking.",
    description:
      "Paid campaigns planned around your goals and audience, with clear reporting you can follow.",
    offerings: [
      { title: "Paid advertising", description: "Search and social ads that reach a relevant local audience." },
      { title: "Campaign strategy", description: "A plan linking goals, audiences, creative and budget." },
      { title: "Audience targeting", description: "Reach people by location, interest and intent." },
      { title: "Retargeting", description: "Bring back people who already visited your site." },
    ],
    benefits: [
      "Reach tied to clear goals",
      "Spend focused on relevant audiences",
      "Landing pages that continue the story",
      "Reporting in plain language",
    ],
    outcome: "Reach the right audience, with clear reporting.",
    visual: "ads",
    visualLabel: "Sample search and social campaign creative mockups; no performance results shown",
    legacyAnchor: "media-marketing",
  },
  {
    id: "social",
    slug: "social-media-handling",
    route: "/services/social-media-handling",
    title: "Social Media Handling",
    group: 1,
    headline: "Show up. Consistently.",
    description:
      "Planning, publishing and community care that keep your social presence active and on-brand.",
    offerings: [
      { title: "Content planning", description: "A calendar that keeps your brand visible and coherent." },
      { title: "Account management", description: "We look after your profiles day to day." },
      { title: "Content publishing", description: "On-brand posts published on schedule." },
      { title: "Community engagement", description: "Timely replies to comments and messages." },
    ],
    benefits: [
      "A steady, recognisable presence",
      "Less time spent on posting",
      "Customers who feel heard",
      "Content that matches your brand",
    ],
    outcome: "A steady, on-brand presence without the daily effort.",
    visual: "social",
    visualLabel: "Illustrative content calendar and branded social feed preview",
    legacyAnchor: "social-handling",
  },
  {
    id: "influencers",
    slug: "local-influencer-collaborations",
    route: "/services/local-influencer-collaborations",
    title: "Local Influencer Collaborations",
    group: 1,
    headline: "Let local voices introduce you.",
    description:
      "We connect your business with creators your neighbourhood already follows, and coordinate the collaboration.",
    offerings: [
      { title: "Creator discovery", description: "Find creators who fit your area and audience." },
      { title: "Influencer partnerships", description: "Briefs, agreements and coordination handled for you." },
      { title: "Campaign coordination", description: "Scheduling and follow-through from start to finish." },
    ],
    benefits: [
      "Introductions from trusted local voices",
      "Collaboration managed for you",
      "Shared links to follow activity",
    ],
    outcome: "Local creators introduce you to new customers.",
    visual: "influencers",
    visualLabel: "Illustrative local creator collaboration brief beside a creator video frame",
    legacyAnchor: "influencer-collabs",
  },
  {
    id: "branding",
    slug: "branding-creative-production",
    route: "/services/branding-creative-production",
    title: "Branding & Creative Production",
    group: 1,
    headline: "A brand that matches your ambition.",
    description:
      "Identity, design and content production that make your business look as capable as it is.",
    offerings: [
      { title: "Brand identity", description: "Logo, colour and type that express your business." },
      { title: "Graphic design", description: "Layouts for print, digital and packaging." },
      { title: "Photography", description: "Images that show your business at its best." },
      { title: "Videography", description: "Short films and clips for web and social." },
    ],
    benefits: [
      "A consistent, memorable look",
      "Creative assets ready to use everywhere",
      "A stronger first impression",
      "One creative thread across channels",
    ],
    outcome: "A stronger, more consistent first impression.",
    visual: "branding",
    visualLabel: "Original concept brand identity, packaging, stationery and color palette; not client work",
    legacyAnchor: "branding-creative-production",
  },
  {
    id: "offline",
    slug: "offline-marketing",
    route: "/services/offline-marketing",
    title: "Offline Marketing",
    group: 1,
    headline: "Make your physical presence work harder.",
    description:
      "Signage, print and on-ground activations that bring people in and point them to your digital front door.",
    offerings: [
      { title: "Physical branding", description: "Storefront and interior branding that gets noticed." },
      { title: "Promotional materials", description: "Flyers, menus and collateral that lead somewhere." },
      { title: "Local activations", description: "On-ground campaigns planned around your neighbourhood." },
      { title: "Signage", description: "Clear, durable signs that make you easy to find." },
    ],
    benefits: [
      "Visibility where customers walk",
      "Print linked to web or NFC",
      "Consistent branding in store",
      "Local presence you can build on",
    ],
    outcome: "Be seen on the street, then online.",
    visual: "offline",
    visualLabel: "Illuminated café sign on a city street",
    legacyAnchor: "offline-marketing",
  },
  {
    id: "seo",
    slug: "local-seo-reputation-management",
    route: "/services/local-seo-reputation-management",
    title: "Local SEO & Reputation Management",
    group: 2,
    headline: "Be the business people find first.",
    description:
      "Improve how your business appears in local search and manage the reviews that shape trust.",
    offerings: [
      {
        title: "Google Business Profile optimization",
        description: "Complete, accurate profiles that help you stand out.",
      },
      { title: "Local search visibility", description: "Structure and content that help you appear nearby." },
      { title: "Business listing optimization", description: "Consistent details across directories." },
      { title: "Review management", description: "Prompt, professional responses to customer reviews." },
    ],
    benefits: [
      "Easier discovery by nearby customers",
      "More trust from visible, managed reviews",
      "Accurate details everywhere",
      "A steady local presence",
    ],
    outcome: "Easier to find, easier to trust.",
    visual: "seo",
    visualLabel: "Illustrative local map and business profile search mockup",
    legacyAnchor: "local-seo-reputation-management",
  },
  {
    id: "analytics",
    slug: "analytics-growth-strategy",
    route: "/services/analytics-growth-strategy",
    title: "Analytics & Growth Strategy",
    group: 2,
    headline: "Know what’s working.",
    description:
      "Dashboards and tracking that turn activity into understanding, and understanding into a growth plan.",
    offerings: [
      { title: "Performance dashboards", description: "One place to see how your channels perform." },
      { title: "Conversion tracking", description: "See which actions lead to enquiries or orders." },
      { title: "Customer insights", description: "Understand who your customers are and what they want." },
      { title: "Data-driven growth planning", description: "Plans built on what the data shows." },
    ],
    benefits: [
      "Clear view of what drives results",
      "Better decisions on where to invest",
      "Fewer guesses, more focus",
      "Reporting you can understand",
    ],
    outcome: "Clear answers on what to repeat.",
    visual: "analytics",
    visualLabel: "Illustrative channel activity dashboard with sample data, not business results",
    legacyAnchor: "analytics-growth-strategy",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
