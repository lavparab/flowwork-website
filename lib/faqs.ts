export type Faq = { q: string; a: string };

export const FAQ_GROUPS: { title: string; items: Faq[] }[] = [
  {
    title: "Getting started",
    items: [
      {
        q: "What does Flowwork do?",
        a: "We build AI systems that turn WhatsApp into a sales and support channel for Indian D2C brands. We start by bringing back the shoppers who leave your store without buying, and confirm cash-on-delivery orders before they ship. Then we can add 24x7 answers, gifting enquiries and reorder reminders. Your team doesn’t reply manually.",
      },
      {
        q: "Who is it for?",
        a: "Indian D2C brands that sell on their own website, usually on Shopify or WooCommerce, and run ads that bring shoppers to the store. It pays off fastest when many shoppers reach checkout and leave without buying.",
      },
      {
        q: "What happens on the 15-minute audit?",
        a: "Before the call we leave a cart on your store and note what happens next. On the call we look at your checkout, your COD share and returns, and how customers reach you on WhatsApp, then tell you what we would fix first. It’s free.",
      },
    ],
  },
  {
    title: "WhatsApp and your brand",
    items: [
      {
        q: "Do we need a new WhatsApp number?",
        a: "No. Everything runs on your own WhatsApp Business number, so customers keep messaging the brand they already know.",
      },
      {
        q: "Will it sound like a bot?",
        a: "Every message is written in your brand voice. You read and approve all of it before anything goes live.",
      },
      {
        q: "Does my team still have to reply?",
        a: "No manual replies. Orders get confirmed, questions answered and carts followed up automatically. Leads that need a person, like a 150-hamper gifting order, are handed to your team with the details already collected.",
      },
    ],
  },
  {
    title: "Packages",
    items: [
      {
        q: "Which package should we start with?",
        a: "Most brands start with Lost Sales Rescue, because it brings back sales first and includes COD confirmation. If your team is also buried in WhatsApp chats, Growth Engine. If you want WhatsApp to become a sales channel of its own, Revenue OS.",
      },
      {
        q: "Do the packages build on each other?",
        a: "Yes. Growth Engine includes everything in Lost Sales Rescue, and Revenue OS includes everything in Growth Engine. You can start small and move up later.",
      },
      {
        q: "How long does it take to go live?",
        a: "Lost Sales Rescue goes live in 7 days, Growth Engine in 2 weeks and Revenue OS in 3 to 4 weeks.",
      },
      {
        q: "How much does it cost?",
        a: "We onboard 5 brands per month. For the first 60 days, our fee is a share of the sales we bring back. After that, we quote a monthly fee once we’ve seen your numbers.",
      },
      {
        q: "Is there a guarantee?",
        a: "Yes. For the first 60 days, our fee is a share of the sales we bring back. If those sales come to less than 3 times our fee, you pay nothing for those 60 days.",
      },
    ],
  },
  {
    title: "Working together",
    items: [
      {
        q: "What do you need from us?",
        a: "Access to your WhatsApp Business number and your store, your FAQs, policies and catalogue, a few examples of how your brand talks to customers, and one person to review and approve the messages.",
      },
      {
        q: "Which store platforms do you work with?",
        a: "Shopify and WooCommerce stores are the usual fit. If you’re on something else, bring it up on the audit.",
      },
    ],
  },
];

export const ALL_FAQS: Faq[] = FAQ_GROUPS.flatMap((g) => g.items);
