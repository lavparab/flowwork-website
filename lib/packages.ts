export type PackageSlug = "lost-sales-rescue" | "growth-engine" | "revenue-os";

export type Feature = { name: string; detail: string };

export type Package = {
  slug: PackageSlug;
  name: string;
  tier: 1 | 2 | 3;
  liveIn: string;
  /** Highlighted as the place to start (lime card, "Start here" badge). */
  startHere?: boolean;
  /** One line under the name. */
  pitch: string;
  /** <title> text (the " · Flowwork" suffix is added) and meta description. */
  seoTitle: string;
  seoDescription: string;
  /** Search phrase the package page targets; shown as the label in its H1. */
  keyword: string;
  /** Guides on /resources that go deeper on this package's topic. */
  related?: string[];
  /** Longer description, from the brand copy. */
  summary: string;
  /** Completes the sentence "Best if …" */
  bestFor: string;
  /** Package this one builds on (everything in it is included). */
  buildsOn?: PackageSlug;
  /** What this tier adds on top of the one before. */
  adds: Feature[];
  phases: { when: string; title: string; detail: string }[];
  faqs: { q: string; a: string }[];
};

export const PACKAGES: Package[] = [
  {
    slug: "lost-sales-rescue",
    name: "Lost Sales Rescue",
    tier: 1,
    liveIn: "7 days",
    startHere: true,
    pitch: "Brings back the shoppers who leave your store.",
    seoTitle: "Lost Sales Rescue: WhatsApp Abandoned Cart Recovery",
    keyword: "WhatsApp abandoned cart recovery",
    seoDescription:
      "Lost Sales Rescue follows up shoppers who leave your store on WhatsApp, answers their questions and brings the sale back. COD confirmation included. Live in 7 days.",
    related: ["whatsapp-cod-confirmation", "reduce-rto-cod-orders"],
    summary:
      "Shoppers who leave your store get a WhatsApp follow up with the product they left, and their questions answered in the chat. Every recovered sale is tracked against shoppers who got no message, so you see exactly what came back. COD Shield is included.",
    bestFor: "your ads bring shoppers to the store and most of them leave without buying.",
    adds: [
      {
        name: "Number capture at the right moment",
        detail: "Phone number first at checkout, plus a WhatsApp opt-in for price drops, restocks or a first order offer.",
      },
      {
        name: "Cart and checkout follow up",
        detail: "Up to 3 messages over a day, with the product they left. A discount only comes last, and only if you want one.",
      },
      {
        name: "Browse follow up",
        detail: "Shoppers you already know who viewed a product and left get one friendly nudge about it.",
      },
      {
        name: "Answers before they buy",
        detail: "Your 30 most common pre-purchase questions answered right in the chat, in your brand voice.",
      },
      {
        name: "Proof in rupees",
        detail: "A unique link in every message, a group of shoppers who get no message, and a weekly report of recovered sales.",
      },
      {
        name: "COD Shield included",
        detail: "Every COD order confirmed on WhatsApp before it ships, unconfirmed orders flagged, and a nudge to pay online.",
      },
      {
        name: "Week 1 win-back campaign",
        detail: "One campaign to past buyers who opted in, so sales start coming in while the follow ups build up.",
      },
    ],
    phases: [
      { when: "Day 1", title: "Kickoff", detail: "One hour. We connect your store and WhatsApp Business number, and learn your products, questions and tone." },
      { when: "Days 2 to 4", title: "Build", detail: "Capture, follow ups, answers, COD confirmation and tracking, written in your brand voice." },
      { when: "Days 5 to 6", title: "You approve", detail: "You read every message and sign it off. Nothing goes live before that." },
      { when: "Day 7", title: "Live", detail: "Shoppers who leave start coming back, and your first weekly report follows." },
    ],
    faqs: [
      {
        q: "How do you get the shopper’s number?",
        a: "Only with their consent: at checkout, or when they opt in to WhatsApp updates on your store. We never buy data or trace anonymous visitors.",
      },
      {
        q: "How do we know the sales came from WhatsApp?",
        a: "Every message has its own link, and 1 in 10 shoppers who leave gets no message at all. You see the difference between the two groups in your own Shopify data.",
      },
      {
        q: "Is COD confirmation still included?",
        a: "Yes. COD Shield comes with it: every COD order is confirmed on WhatsApp before it ships, and orders nobody confirms are flagged for your team.",
      },
      {
        q: "What is the guarantee?",
        a: "For the first 60 days, our fee is a share of the sales we bring back. If those sales come to less than 3 times our fee, you pay nothing for those 60 days.",
      },
    ],
  },
  {
    slug: "growth-engine",
    name: "Growth Engine",
    tier: 2,
    liveIn: "2 weeks",
    pitch: "A complete WhatsApp assistant for your store.",
    seoTitle: "Growth Engine: WhatsApp Assistant for D2C Stores",
    keyword: "WhatsApp assistant for D2C stores",
    seoDescription:
      "24x7 answers, catalogue sharing, order updates and gifting leads on WhatsApp for Indian D2C brands, plus cart recovery and COD confirmation. Live in 2 weeks.",
    summary:
      "Everything in Lost Sales Rescue, plus an assistant that answers questions 24x7, shares your catalogue, sends order updates, captures gifting enquiries and runs your Diwali campaign.",
    bestFor: "your team spends hours a day replying on WhatsApp.",
    buildsOn: "lost-sales-rescue",
    adds: [
      { name: "24x7 answers", detail: "Delivery, COD, sizing, ingredients, “which one should I buy”. Answered in seconds, at any hour." },
      { name: "Catalogue in chat", detail: "Customers browse products and add to cart without leaving WhatsApp." },
      { name: "Order and shipping updates", detail: "Customers always know where their order is, so “where is my order?” stops landing on your team." },
      { name: "Gifting enquiry capture", detail: "Corporate and bulk enquiries are qualified on quantity, budget, date and city, then handed to your team ready to quote." },
      { name: "Your Diwali campaign", detail: "Written in your voice, approved by you, and scheduled before the festive rush." },
    ],
    phases: [
      { when: "Days 1–2", title: "Map", detail: "Your FAQs, catalogue, policies and tone of voice." },
      { when: "Days 3–9", title: "Build", detail: "Everything in Lost Sales Rescue, plus answers, catalogue, order updates, gifting capture and your Diwali campaign." },
      { when: "Days 10–13", title: "You approve", detail: "You review every flow and message before a customer sees it." },
      { when: "Day 14", title: "Live", detail: "Your WhatsApp answers, sells and follows up on its own." },
    ],
    faqs: [
      {
        q: "Is Lost Sales Rescue included?",
        a: "Yes. Growth Engine includes everything in Lost Sales Rescue, so cart recovery, COD confirmation and the weekly recovered sales report come with it.",
      },
      {
        q: "What’s in the Diwali campaign?",
        a: "A WhatsApp campaign for the festive season, written in your brand voice, approved by you and scheduled before the rush.",
      },
      {
        q: "What happens to gifting enquiries?",
        a: "The assistant asks the questions your team would ask (quantity, budget, delivery date, city) and hands the lead over, ready to quote.",
      },
    ],
  },
  {
    slug: "revenue-os",
    name: "Revenue OS",
    tier: 3,
    liveIn: "3–4 weeks",
    pitch: "WhatsApp becomes a sales channel of its own.",
    seoTitle: "Revenue OS: Sell and Reorder on WhatsApp",
    keyword: "WhatsApp ordering and reorders",
    seoDescription:
      "Sell on WhatsApp: in-chat ordering, automatic reorders, distributor leads, year-round festival campaigns and a monthly revenue dashboard. Live in 3–4 weeks.",
    summary:
      "Everything in Growth Engine, plus in-chat ordering, automatic reorders, distributor lead capture, festival campaigns all year round and a monthly revenue dashboard.",
    bestFor: "you want WhatsApp to become a revenue line of its own.",
    buildsOn: "growth-engine",
    adds: [
      { name: "In-chat ordering", detail: "Customers place orders right inside WhatsApp, without visiting your website." },
      { name: "Automatic reorders", detail: "Reminders timed to when customers usually run out, with a one-tap reorder." },
      { name: "Distributor lead capture", detail: "Shops and distributors who want to stock your products are qualified and handed to your team." },
      { name: "Year-round festival campaigns", detail: "Rakhi, Diwali, Christmas, wedding season and more, planned and approved well ahead." },
      { name: "Monthly revenue dashboard", detail: "See what WhatsApp brought in each month, from chat orders to recovered carts and reorders." },
    ],
    phases: [
      { when: "Week 1", title: "Map", detail: "Products, reorder cycles, your distributor process and your festival calendar." },
      { when: "Weeks 2–3", title: "Build", detail: "Everything in Growth Engine, plus in-chat ordering, reorders, distributor capture and the dashboard." },
      { when: "Week 3", title: "You approve", detail: "You review every flow, campaign and message before launch." },
      { when: "Weeks 3–4", title: "Live", detail: "WhatsApp takes orders on its own, and you get a revenue report every month." },
    ],
    faqs: [
      {
        q: "Does Revenue OS include the other packages?",
        a: "Yes. It includes everything in Growth Engine, which includes everything in Lost Sales Rescue.",
      },
      {
        q: "What’s in the monthly dashboard?",
        a: "A monthly view of the revenue WhatsApp brings in: orders placed in chat, recovered carts and reorders.",
      },
      {
        q: "What is distributor lead capture?",
        a: "Enquiries from shops and distributors who want to stock your products get qualified in the chat and handed to your team.",
      },
    ],
  },
];

export function getPackage(slug: string) {
  return PACKAGES.find((p) => p.slug === slug);
}

/** Every feature a package includes, grouped by the tier it comes from. */
export function includedGroups(pkg: Package) {
  return PACKAGES.filter((p) => p.tier <= pkg.tier).map((p) => ({ from: p, features: p.adds }));
}

/** Comparison rows for the packages page. */
export const COMPARISON: { group: string; rows: { name: string; tier: 1 | 2 | 3 }[] }[] = [
  {
    group: "Win back lost sales",
    rows: [
      { name: "WhatsApp number capture at checkout and by opt-in", tier: 1 },
      { name: "Cart and checkout follow up", tier: 1 },
      { name: "Browse follow up", tier: 1 },
      { name: "Answers to pre-purchase questions", tier: 1 },
      { name: "Recovered sales report, measured against a holdout group", tier: 1 },
      { name: "Week 1 win-back campaign", tier: 1 },
    ],
  },
  {
    group: "Protect every COD order",
    rows: [
      { name: "Instant COD confirmation on WhatsApp", tier: 1 },
      { name: "Pre-dispatch flagging of fake and unreachable orders", tier: 1 },
      { name: "Nudge to pay online instead of COD", tier: 1 },
    ],
  },
  {
    group: "Support and sell, 24x7",
    rows: [
      { name: "Answers to customer questions, 24x7", tier: 2 },
      { name: "Catalogue sharing in chat", tier: 2 },
      { name: "Order and shipping updates", tier: 2 },
      { name: "Corporate and bulk gifting enquiries", tier: 2 },
      { name: "Diwali campaign", tier: 2 },
    ],
  },
  {
    group: "Turn WhatsApp into a sales channel",
    rows: [
      { name: "In-chat ordering", tier: 3 },
      { name: "Automatic reorders", tier: 3 },
      { name: "Distributor lead capture", tier: 3 },
      { name: "Year-round festival campaigns", tier: 3 },
      { name: "Monthly revenue dashboard", tier: 3 },
    ],
  },
  {
    group: "Always included",
    rows: [
      { name: "Runs on your own WhatsApp Business number", tier: 1 },
      { name: "Written in your brand voice", tier: 1 },
      { name: "Approved by you before it goes live", tier: 1 },
    ],
  },
];
