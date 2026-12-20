export interface BlogSection {
  heading?: string;
  body: string[];
  list?: string[];
  quote?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  accent: "signal" | "teal" | "blush";
  author?: string;
  publishedAt?: string;
  featuredImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "snack-brand-india",
    title: "Running a snack brand in India? Here's what's actually breaking your growth.",
    category: "Retail & FMCG",
    excerpt:
      "Good packaging and a decent product aren't enough in Indian retail. Here's why most snack brands stall out, and the three-part system we use to fix it.",
    readTime: "6 min read",
    accent: "signal",
    sections: [
      {
        heading: "The problem isn't your product",
        body: [
          "Most snack brands we talk to have already solved the hard part — the product is good, the packaging looks sharp, and early customers genuinely like it. The growth stalls somewhere else entirely: in the gap between 'someone sees the product' and 'someone actually buys it and comes back for more.'",
          "Indian retail makes that gap wide. Distribution is fragmented across thousands of independent kirana stores instead of a handful of big chains. Shelf space goes to whoever the shopkeeper trusts or whoever pays for visibility, not necessarily the best product. And a shopper who tries your snack once has almost no easy way to tell you what they thought — so you're flying blind on the one thing that actually predicts repeat purchase: whether people liked it.",
        ],
      },
      {
        heading: "Why ads alone don't fix it",
        body: [
          "Running Meta and Google ads gets people aware of your brand, but awareness doesn't put your snack on a shelf in a shop that's fifteen minutes from someone's house, and it doesn't tell you which of your fifty retail listings are actually selling versus quietly gathering dust. We've seen brands pour money into ad spend while the on-ground reality — poor placement, expired stock, a shopkeeper who's never even opened the box — quietly kills the return on every rupee spent.",
          "Ads work best as one piece of a system, not the whole system. The other pieces are what happens at the shelf and after the sale.",
        ],
      },
      {
        heading: "How we actually help",
        body: [
          "We run this as three connected pieces, not three separate services.",
          "First, targeted paid media built around a specific goal — trial in a specific pincode, awareness ahead of a retail push, or retargeting people who've engaged but not bought — with every rupee tracked back to a real outcome, not just clicks.",
          "Second, on-ground reports. We physically visit your retail points, check shelf placement, stock rotation, and pricing, and send back a structured report so you know exactly which outlets are working and which ones need a conversation with the distributor — instead of guessing from a spreadsheet.",
          "Third, and this is the piece most brands are missing entirely: NFC-enabled review cards placed right at the point of sale. A shopper taps their phone on the card at the shop counter and is routed straight to a quick review or rating — no app, no friction. That gives you a live, honest read on what customers actually think, store by store, and turns a one-time buyer into a data point you can act on and a customer you can bring back.",
        ],
      },
      {
        heading: "What this looks like in practice",
        body: [
          "A brand we'd typically work with has real product-market fit but growth that's plateaued because the connection between ad spend, shelf performance, and what customers actually think doesn't exist yet. Our job is to build that connection — so a rupee spent on ads, a visit to a retail counter, and a tap on an NFC card all feed into the same picture of what's working.",
        ],
      },
    ],
  },
  {
    slug: "gyms-clinics-cafes",
    title: "How we help gyms, clinics, and cafes turn foot traffic into reviews and bookings",
    category: "Local Business",
    excerpt:
      "You already have the customers walking through the door. The problem is almost nobody leaves a review or books their next visit before they walk back out. Here's the fix.",
    readTime: "5 min read",
    accent: "teal",
    featuredImage: {
      src: "/images/serio/local-business.webp",
      alt: "A neighborhood cafe with outdoor seating and a visible street entrance",
      width: 1600,
      height: 1000,
    },
    sections: [
      {
        heading: "The reception desk is where reviews go to die",
        body: [
          "Gyms, clinics, and cafes all share the same quiet problem: the business depends on local reputation and repeat visits, but there's no reliable system for actually collecting either. Front desk staff are busy. Customers mean to leave a review and forget by the time they're in the car. A happy patient walks out of a clinic without ever booking their follow-up, because nobody handed them an easy way to do it on the spot.",
          "The result is a Google listing with far fewer reviews than the business deserves, and a steady trickle of one-time visitors who never get invited back at the right moment.",
        ],
      },
      {
        heading: "The NFC review card system",
        body: [
          "We install a small NFC-enabled card or stand right at your counter or reception. A customer taps their phone on it — no app to download — and lands directly on a page that either routes them to leave a Google review or lets them book their next appointment or class slot, depending on what makes sense for your business.",
          "It works because it removes every point of friction. The ask happens at the exact moment someone is already standing there, satisfied, phone in hand. That's the moment reviews and rebookings actually happen — not three days later when they've forgotten.",
        ],
      },
      {
        heading: "Ads and reviews compound each other",
        body: [
          "A higher review count and rating make every rupee of local ad spend work harder — people trust a clinic with 200 reviews over one with 12, and Google's own local search ranking rewards it too. So the NFC card system and our paid media work together: ads bring new people in the door, and the card turns them into visible social proof that makes the next ad even more effective.",
        ],
      },
      {
        heading: "What this looks like for each business",
        body: [
          "For gyms, it's less about single reviews and more about renewal — the card can route members straight to a rebooking or renewal page right as they finish a session, when motivation is highest.",
          "For clinics, it's trust and continuity — patients tap to book their follow-up before they've even left the building, and the review flow builds the kind of Google presence that makes new patients comfortable choosing you.",
          "For cafes, it's about turning a good first visit into a habit — a quick review ask paired with a simple loyalty nudge, timed to the moment someone's already happy with their order.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
