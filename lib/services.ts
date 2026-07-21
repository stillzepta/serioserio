import { Code2, MapPin, MonitorPlay, Smartphone, TrendingUp, Users, type LucideIcon } from "lucide-react";

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  detail: string;
  goodFor: string;
  accent: "signal" | "teal" | "blush";
}

export const SERVICES: Service[] = [
  {
    slug: "web-infrastructure",
    icon: Code2,
    title: "Web Infrastructure",
    accent: "signal",
    short: "High-speed, conversion-optimized landing pages built on modern tech stacks.",
    detail:
      "We design and build fast, mobile-first websites and landing pages engineered around one job: turning a visitor into a booked call. No bloated templates, no slow load times.",
    goodFor: "Manufacturers, wholesalers, and service businesses that need a site that actually converts B2B and wholesale traffic.",
  },
  {
    slug: "nfc-tech",
    icon: Smartphone,
    title: "NFC & Tech Implementation",
    accent: "teal",
    short: "Physical smart-tap systems for clinics, cafes, and storefronts.",
    detail:
      "We install custom NFC stands and cards at your reception or counter. One tap on a smartphone routes a customer straight to a 5-star Google review or an instant booking slot — zero apps required.",
    goodFor: "Clinics, cafes, salons, and any storefront that depends on reviews and repeat visits.",
  },
  {
    slug: "media-marketing",
    icon: TrendingUp,
    title: "Online Media Marketing",
    accent: "blush",
    short: "Data-driven performance advertising across Meta and Google.",
    detail:
      "We plan, launch, and optimize paid campaigns across Meta and Google Ads, and track every rupee spent straight through to a booked appointment or closed sale — not just clicks and impressions.",
    goodFor: "Businesses ready to turn ad spend into a predictable, trackable pipeline instead of a guessing game.",
  },
  {
    slug: "social-handling",
    icon: MonitorPlay,
    title: "Social Media Handling",
    accent: "signal",
    short: "Full-stack brand management for your social channels.",
    detail:
      "We design the aesthetic, write the copy, and keep your channels posting consistently, so your brand looks active and credible online while you stay focused on running the business.",
    goodFor: "Brands that need a consistent, professional presence without hiring an in-house social team.",
  },
  {
    slug: "influencer-collabs",
    icon: Users,
    title: "Local Influencer Collabs",
    accent: "teal",
    short: "Strategic partnerships with regional creators.",
    detail:
      "We find and negotiate with regional creators whose audience overlaps with yours, driving hyper-local awareness and real foot traffic to your physical storefront.",
    goodFor: "Local businesses that want to build trust and drive walk-ins in the city or region they actually serve.",
  },
  {
    slug: "offline-marketing",
    icon: MapPin,
    title: "Offline Marketing",
    accent: "blush",
    short: "Hoardings, smart-posters, and physical brand assets.",
    detail:
      "We plan and place high-impact physical marketing — from strategic hoarding placements to NFC-enabled smart posters — bridging the gap between your digital presence and your local market.",
    goodFor: "Businesses that want visibility beyond the screen, in the neighborhoods they actually serve.",
  },
];
