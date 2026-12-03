import type { Metadata } from "next";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import FaqThread from "@/components/chat/FaqThread";
import PhoneDemo from "@/components/chat/PhoneDemo";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import PackageCards from "@/components/PackageCards";
import ProcessSteps from "@/components/ProcessSteps";
import RtoCalculator from "@/components/RtoCalculator";
import Testimonials from "@/components/Testimonials";
import WhatsAppLink from "@/components/WhatsAppLink";
import { ARTICLES } from "@/lib/articles";
import { HERO_BRAND, HERO_SCRIPT, HOME_FAQ } from "@/lib/chat";
import { PACKAGES } from "@/lib/packages";
import { ORG_ID, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "WhatsApp Cart Recovery for Indian D2C Brands · Flowwork",
  absoluteTitle: true,
  description:
    "Lost Sales Rescue brings back the shoppers who leave your store, on WhatsApp. Live in 7 days. 3x our fee in recovered sales within 60 days, or you pay nothing.",
  path: "/",
});

const TEARDOWN_TEXT = "Hi Flowwork, I'd like a free cart teardown. My store is: ";

const RESCUE = [
  {
    title: "Capture",
    detail:
      "We get the shopper’s WhatsApp number at the moment they show interest: phone number first at checkout, plus a WhatsApp opt-in for price drops, restocks or a first order offer.",
  },
  {
    title: "Follow up",
    detail:
      "Shoppers who leave get up to 3 messages over a day, with the product they left. Their questions get answered right in the chat. A discount only comes last, and only if you want one.",
  },
  {
    title: "Prove",
    detail:
      "Every message carries its own link, and 1 in 10 shoppers who leave gets no message at all. The difference between the two groups is the money we brought back.",
  },
];

const INCLUDED = [
  "COD Shield: every COD order confirmed before it ships, with a nudge to pay online",
  "A win-back campaign to your past buyers in week 1",
  "Answers to your 30 most common pre-purchase questions",
  "Your next festival campaign, written and scheduled",
];

const HOME_STEPS = [
  {
    title: "Free cart teardown",
    detail: "We leave a cart on your store and send you a short video of what happened next, and what we would have sent.",
  },
  {
    title: "One-hour kickoff",
    detail: "We connect your store and WhatsApp Business number, and learn your products, questions and tone.",
  },
  {
    title: "You approve",
    detail: "You read every message before a shopper does. Nothing goes live without your sign-off.",
  },
  {
    title: "Live in 7 days",
    detail: "Shoppers who leave start coming back, and you see every recovered sale in a weekly report.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": `${SITE.url}/#business`,
          name: SITE.name,
          url: SITE.url,
          description: SITE.description,
          image: `${SITE.url}/og-image.png`,
          logo: `${SITE.url}/brand/flowwork-logo-512.png`,
          parentOrganization: { "@id": ORG_ID },
          address: {
            "@type": "PostalAddress",
            addressLocality: SITE.city,
            addressRegion: SITE.region,
            addressCountry: "IN",
          },
          areaServed: { "@type": "Country", name: SITE.serviceArea },
          knowsAbout: ["WhatsApp automation", "Abandoned cart recovery", "COD order confirmation", "RTO reduction"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "WhatsApp automation packages",
            itemListElement: PACKAGES.map((p) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: p.name,
                description: p.summary,
                url: `${SITE.url}/packages/${p.slug}`,
              },
            })),
          },
        }}
      />

      {/* ---------------------------------------------------------------- hero */}
      <section className="pt-12 pb-24 md:pt-16">
        <div className="wrap grid items-center gap-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
          <div>
            <h1>
              <span className="kicker">WhatsApp cart recovery for Indian D2C brands</span>{" "}
              <span className="display mt-7 block !text-[clamp(42px,4.5vw,60px)]">
                Most shoppers leave.{" "}
                <br />
                We win them back{" "}
                <br />
                <span className="hl">on WhatsApp.</span>
              </span>
            </h1>
            <p className="lede mt-7 max-w-[540px]">
              Most people your ads send to your store leave without buying. Lost Sales Rescue follows them up on
              WhatsApp, answers their questions in the chat and brings the sale back. Live in 7 days, on your own
              WhatsApp Business number.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <WhatsAppLink location="hero-teardown" text={TEARDOWN_TEXT} className="btn btn-lime">
                Get a free cart teardown <span className="arrow">→</span>
              </WhatsAppLink>
              <BookButton location="hero" className="btn btn-ghost" />
            </div>
            <dl className="mt-14 grid max-w-[560px] grid-cols-1 border-t border-line xs:grid-cols-3">
              {[
                ["7 days", "to go live"],
                ["1 hour", "of your team’s time"],
                ["3x", "our fee in recovered sales, or you pay nothing"],
              ].map(([k, v], i) => (
                <div key={k} className={`pt-[18px] pr-[18px] ${i ? "xs:border-l xs:border-line xs:pl-[18px]" : ""}`}>
                  <dt className="text-[28px] font-bold tracking-[-0.04em]">{k}</dt>
                  <dd className="mt-1 text-[13.5px] leading-snug text-dim">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex justify-center xl:justify-start">
            <PhoneDemo
              brand={HERO_BRAND.brand}
              initial={HERO_BRAND.initial}
              script={HERO_SCRIPT}
              label="Example: 15 minutes after leaving checkout, a shopper gets a WhatsApp message that her Vitamin C Serum is still in her cart. She asks whether it suits oily skin, gets an answer straight away, pays online and the order is marked as recovered on WhatsApp."
              caption="Example brand · every recovered sale is tracked"
              className="mx-auto xl:mx-0"
              callouts={[
                { id: "nudge", title: "15 minutes after they leave", text: "A WhatsApp nudge with the product they left", top: 225 },
                { id: "won", title: "Question answered", text: "The sale comes back, and it shows in your report", top: 585 },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- how the rescue works */}
      <section className="section">
        <div className="wrap">
          <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">Lost Sales Rescue</p>
              <h2 className="h2 mt-[18px] max-w-[820px]">Three parts, one job: win back the sale.</h2>
            </div>
            <p className="max-w-[380px] text-[16px] text-muted">
              We message only shoppers who gave their number and agreed to hear from you on WhatsApp.
            </p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-[24px] border border-line bg-line lg:grid-cols-3">
            {RESCUE.map((s, i) => (
              <li key={s.title} className="flex flex-col bg-canvas p-7 sm:p-8">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-[13px] text-accent tabular-nums">
                  0{i + 1}
                </span>
                <h3 className="mt-5 text-[24px] font-semibold tracking-[-0.03em] sm:mt-10">{s.title}</h3>
                <p className="mt-2 text-[15.5px] text-muted">{s.detail}</p>
              </li>
            ))}
          </ol>
          <div className="card mt-4 p-7 sm:p-8">
            <h3 className="text-[19px] font-semibold tracking-[-0.02em]">Included at no extra cost</h3>
            <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
              {INCLUDED.map((x) => (
                <li key={x} className="bullet-lime flex gap-2.5 border-b border-line py-[11px] text-[15px]">
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-center">
            <Link href="/lost-sales-calculator" className="link-arrow">
              Work out what your checkout loses each month <span aria-hidden>→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- guarantee */}
      <section className="section">
        <div className="wrap grid items-stretch gap-4 lg:grid-cols-[1.2fr_.8fr]">
          <div className="card flex flex-col p-7 sm:p-10">
            <p className="eyebrow">Our guarantee</p>
            <h2 className="h2 mt-[18px]">3x our fee in 60 days, or you pay nothing.</h2>
            <p className="lede mt-6 max-w-[620px]">
              For the first 60 days, our fee is a share of the sales we bring back. If those sales come to less than 3
              times our fee, you pay nothing for those 60 days.
            </p>
            <p className="mt-5 max-w-[620px] text-[15px] text-dim">
              Measured in your own Shopify data, against the shoppers who got no message. It holds as long as the
              checkout changes stay live and messages are approved within 48 hours.
            </p>
          </div>
          <div className="flex flex-col rounded-[28px] border border-lime bg-lime p-7 text-ink sm:p-10">
            <span className="self-start rounded-full bg-ink px-3 py-1 text-[12px] font-semibold text-lime">
              Limited places
            </span>
            <h3 className="mt-8 text-[30px] leading-[1.05] font-bold tracking-[-0.04em]">We onboard 5 brands per month</h3>
            <p className="mt-4 text-[16px] text-[#2d3a1c]">
              That way every brand gets our full attention, and with your permission we write up your results as a case
              study.
            </p>
            <div className="mt-auto pt-8">
              <WhatsAppLink
                location="home-places"
                text="Hi Flowwork, I'd like one of this month's places. My store is: "
                className="btn btn-ink"
              >
                Ask for a place <span className="arrow">→</span>
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- calculator */}
      <section className="section">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-20">
          <div>
            <p className="eyebrow">Included: COD Shield</p>
            <h2 className="h2 mt-[18px]">Returned COD parcels are covered too.</h2>
            <p className="lede mt-6 max-w-[520px]">
              A fake or unreachable COD order costs you shipping both ways, packaging and a sale that never happens.
              Every Lost Sales Rescue includes COD Shield, at no extra cost.
            </p>
            <p className="mt-5 max-w-[520px] text-muted">
              Move the sliders to your numbers. Each COD order gets confirmed on WhatsApp before it ships, and the
              shopper gets a nudge to pay online instead.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <BookButton location="home-calculator">
                Check it with your real data <span className="arrow">→</span>
              </BookButton>
              <Link href="/rto-calculator" className="link-arrow">
                Full calculator <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <RtoCalculator />
        </div>
      </section>

      {/* ---------------------------------------------------------------- packages */}
      <section className="section">
        <div className="wrap">
          <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">After the first 60 days</p>
              <h2 className="h2 mt-[18px]">Keep growing on WhatsApp.</h2>
            </div>
            <p className="max-w-[380px] text-[16px] text-muted">
              Once shoppers are coming back, most brands add 24x7 answers, order updates and reorders. All of it runs
              on your own number and goes live only after you approve it.
            </p>
          </div>
          <PackageCards only={["growth-engine", "revenue-os"]} />
          <p className="mt-8 text-center">
            <Link href="/packages" className="link-arrow">
              Compare everything side by side <span aria-hidden>→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- how it works */}
      <section className="section">
        <div className="wrap">
          <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="h2 mt-[18px] max-w-[720px]">From a free teardown to live in 7 days.</h2>
            </div>
            <Link href="/how-it-works" className="link-arrow self-start lg:self-auto">
              The full process <span aria-hidden>→</span>
            </Link>
          </div>
          <ProcessSteps steps={HOME_STEPS} />
        </div>
      </section>

      {/* ---------------------------------------------------------------- faq */}
      <section className="section">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="h2 mt-[18px]">Questions founders ask us.</h2>
            <p className="mt-6 max-w-[360px] text-muted">Answered the way we’d answer them on WhatsApp: short.</p>
            <Link href="/faq" className="link-arrow mt-8">
              All questions <span aria-hidden>→</span>
            </Link>
          </div>
          <FaqThread items={HOME_FAQ} />
        </div>
      </section>

      <Testimonials />

      {/* ---------------------------------------------------------------- resources */}
      <section className="section">
        <div className="wrap">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">Resources</p>
              <h2 className="h2 mt-[18px] max-w-[720px]">Guides for cutting returns and selling on WhatsApp.</h2>
            </div>
            <Link href="/resources" className="link-arrow self-start lg:self-auto">
              All resources <span aria-hidden>→</span>
            </Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {ARTICLES.slice(0, 2).map((a) => (
              <li key={a.slug}>
                <Link href={`/resources/${a.slug}`} className="card group flex h-full flex-col p-7 transition-colors hover:border-accent">
                  <h3 className="text-[22px] leading-tight font-bold tracking-[-0.03em] group-hover:text-accent">{a.title}</h3>
                  <p className="mt-3 text-[15.5px] text-muted">{a.description}</p>
                  <span className="mt-auto pt-6 text-[14px] text-dim">{a.readingMinutes} min read →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        title={
          <>
            Your ads already brought the shoppers. <em className="hl not-italic">Let’s bring them back.</em>
          </>
        }
        note="Free cart teardown: we leave a cart on your store and show you what happened next."
      />
    </>
  );
}
