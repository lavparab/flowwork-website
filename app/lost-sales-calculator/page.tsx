import type { Metadata } from "next";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import CtaSection from "@/components/CtaSection";
import JsonLd from "@/components/JsonLd";
import LostSalesCalculator from "@/components/LostSalesCalculator";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Lost Sales Calculator: What Abandoned Checkouts Cost You",
  description:
    "Free lost sales calculator for D2C brands: see how much money leaves your checkout every month, and what a WhatsApp follow up could win back.",
  path: "/lost-sales-calculator",
});

const MATH = [
  ["Shoppers leaving checkout", "Shoppers who start checkout × share who don’t finish"],
  ["Money in their carts", "Shoppers leaving checkout × average order value"],
  ["Won back", "Shoppers leaving × share who left a number × the share you expect WhatsApp to win back × average order value"],
];

export default function LostSalesCalculatorPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Lost sales calculator for abandoned checkouts",
          url: `${SITE.url}/lost-sales-calculator`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Lost sales calculator", path: "/lost-sales-calculator" }])} />
      <section className="pt-16 pb-24 md:pt-24">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[1fr_minmax(0,500px)] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <h1>
              <span className="kicker">Lost sales calculator for D2C brands</span>{" "}
              <span className="display mt-7 block !text-[clamp(42px,5.2vw,76px)]">
                What are abandoned checkouts <span className="hl">really</span> costing you?
              </span>
            </h1>
            <p className="lede mt-7 max-w-[540px]">
              You paid to bring every shopper to your store. Most of the ones who reach checkout still leave without
              buying, and nobody follows up. That money never shows on a report, which is why nobody owns it.
            </p>
            <p className="mt-5 max-w-[540px] text-muted">
              Set the sliders to your numbers. Your settings are saved in the link, so you can send it to a co-founder.
            </p>
            <div className="mt-9">
              <BookButton location="lost-sales-calculator-hero">
                Run it with your real checkout data <span className="arrow">→</span>
              </BookButton>
            </div>
          </div>
          <LostSalesCalculator shareable headingLevel="h2" />
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">The maths</p>
            <h2 className="h2 mt-[18px]">No magic numbers.</h2>
            <p className="mt-6 max-w-[480px] text-muted">
              The calculator only multiplies the numbers you give it. The last choice is your own assumption about how
              many shoppers a WhatsApp follow up would win back. On the audit we replace every assumption with your
              actual checkout data.
            </p>
          </div>
          <dl className="border-t border-line">
            {MATH.map(([k, v]) => (
              <div key={k} className="border-b border-line py-6">
                <dt className="font-semibold">{k}</dt>
                <dd className="mt-1 font-mono text-[14px] text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow">The fix</p>
            <h2 className="h2 mt-[18px] max-w-[760px]">Lost Sales Rescue brings those shoppers back.</h2>
            <p className="mt-6 max-w-[600px] text-muted">
              Shoppers who leave get a WhatsApp follow up with the product they left, and their questions answered in
              the chat. If the sales we bring back in 60 days come to less than 3 times our fee, you pay nothing. COD
              returns too? Try the{" "}
              <Link href="/rto-calculator" className="text-accent underline underline-offset-4">
                RTO calculator
              </Link>
              .
            </p>
          </div>
          <Link href="/packages/lost-sales-rescue" className="btn btn-ghost">
            See Lost Sales Rescue <span className="arrow">→</span>
          </Link>
        </div>
      </section>

      <CtaSection
        title={
          <>
            Want the real number? <em className="hl not-italic">We’ll find it in 15&nbsp;minutes.</em>
          </>
        }
      />
    </>
  );
}
