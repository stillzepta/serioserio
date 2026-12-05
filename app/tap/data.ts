export const contactHref = "/contact#audit";

type PricedItem = readonly [name: string, price: number];
type Service = readonly [name: string, duration: string];

export type OrderDemo = {
  kind: "order";
  menu: Record<string, readonly PricedItem[]>;
};
export type BookingDemo = {
  kind: "booking";
  services: readonly Service[];
  note?: string;
};
export type RetailDemo = {
  kind: "retail";
  products: readonly PricedItem[];
  reviews: readonly (readonly [reviewer: string, message: string])[];
};
type ProfileDemo = { kind: "profile" };
type Business = {
  id: string;
  name: string;
  category: string;
  placement: string;
  story: {
    headline: string;
    description: string;
    product: string;
    benefits: readonly [string, string, string];
  };
  demo: OrderDemo | BookingDemo | RetailDemo | ProfileDemo;
};

export const businesses = [
  {
    id: "restaurants",
    name: "Sample Bistro",
    category: "Restaurants",
    placement: "Table tents and menu stands",
    story: {
      headline: "Turn every table into an ordering point.",
      description: "A table stand opens your menu on guests’ phones so they can browse and order when they’re ready.",
      product: "NFC table stand",
      benefits: ["Give guests the menu as soon as they sit down.", "Tie each order to the right table.", "Invite feedback after the meal."],
    },
    demo: {
      kind: "order",
      menu: {
        Starters: [["Paneer tikka", 240], ["Veg spring rolls", 180]],
        Mains: [["Butter chicken", 340], ["Dal makhani", 260], ["Veg biryani", 280]],
        Desserts: [["Gulab jamun", 120], ["Chocolate brownie", 160]],
      },
    },
  },
  {
    id: "cafes",
    name: "Sample Café",
    category: "Cafés",
    placement: "Counters, tables and takeaway cups",
    story: {
      headline: "From coffee counter to customer connection.",
      description: "Put your café menu within reach while guests are at the counter or settling in at a table.",
      product: "NFC countertop coaster",
      benefits: ["Put drinks and food on a single menu.", "Let guests browse before they order.", "Make it easy to share feedback after a visit."],
    },
    demo: {
      kind: "order",
      menu: {
        Drinks: [["Filter coffee", 90], ["Cold brew", 180], ["Masala chai", 70]],
        Food: [["Avocado toast", 260], ["Croissant", 140], ["Banana bread", 120]],
      },
    },
  },
  {
    id: "retail",
    name: "Sample Boutique",
    category: "Retail",
    placement: "Shelves, windows and product tags",
    story: {
      headline: "Let every product tell its story.",
      description: "A tap on a shelf or product tag opens the catalogue right where customers are shopping.",
      product: "NFC product tag",
      benefits: ["Put product details and prices within reach.", "Let shoppers compare items at their own pace.", "Start enquiries with the item already in context."],
    },
    demo: {
      kind: "retail",
      products: [["Linen shirt", 1800], ["Leather tote", 3200], ["Ceramic mug set", 950], ["Cotton scarf", 700]],
      reviews: [
        ["Sample reviewer A", "Lovely fabric and fit."],
        ["Sample reviewer B", "Good quality for the price."],
      ],
    },
  },
  {
    id: "salons",
    name: "Sample Salon",
    category: "Salons & Wellness",
    placement: "Reception desk and mirrors",
    story: {
      headline: "Turn walk-ins into appointments.",
      description: "Let visitors discover your services and choose a time while they’re still at reception.",
      product: "NFC appointment stand",
      benefits: ["Show treatments and their durations.", "Let clients choose a day and time.", "Make it easy to book the next visit before leaving."],
    },
    demo: {
      kind: "booking",
      services: [["Haircut & style", "45 min"], ["Hair colour", "90 min"], ["Facial", "60 min"]],
    },
  },
  {
    id: "healthcare",
    name: "Sample Clinic",
    category: "Healthcare",
    placement: "Reception and waiting area",
    story: {
      headline: "Simplify the patient journey.",
      description: "A reception touchpoint gives patients a clear place to start when they need clinic information or an appointment.",
      product: "NFC reception plaque",
      benefits: ["Keep clinic hours and services easy to find.", "Let patients browse appointment slots.", "Keep medical details out of the tap experience."],
    },
    demo: {
      kind: "booking",
      note: "Mon–Sat · 9am–6pm. No medical details are collected here.",
      services: [["General consultation", "20 min"], ["Dental check-up", "30 min"], ["Eye test", "30 min"]],
    },
  },
  {
    id: "other",
    name: "Sample Studio",
    category: "Other Businesses",
    placement: "Counters, vehicles or business cards",
    story: {
      headline: "Make every introduction count.",
      description: "Give people a business profile they can open from a card, a welcome desk or a showroom counter.",
      product: "NFC business cards",
      benefits: ["Share key business details in one place.", "Offer a choice of contact channels.", "Make it easy to follow up after a meeting."],
    },
    demo: { kind: "profile" },
  },
] as const satisfies readonly Business[];

export type Industry = (typeof businesses)[number];

export const days = ["Mon", "Tue", "Wed"];
export const times = ["10:00", "11:30", "14:00", "16:30"];
export const reviewTags = ["Great food", "Quick service", "Friendly staff"];

const indianNumbers = new Intl.NumberFormat("en-IN");

export function rupees(amount: number) {
  return `₹${indianNumbers.format(amount)}`;
}
