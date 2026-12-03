"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { Mark } from "./Logo";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const count = (n: number) => Math.round(n).toLocaleString("en-IN");

const FIELDS = [
  {
    key: "checkouts",
    ask: "How many shoppers start checkout each month?",
    unit: "start checkout",
    min: 200,
    max: 30000,
    step: 100,
    fmt: count,
  },
  {
    key: "done",
    ask: "How many of them finish the order?",
    unit: "finish",
    min: 10,
    max: 90,
    step: 5,
    fmt: (v: number) => `${v}%`,
  },
  {
    key: "phone",
    ask: "How many leave a phone number before they go?",
    hint: "Usually everyone who reached the address step",
    unit: "leave a number",
    min: 10,
    max: 100,
    step: 5,
    fmt: (v: number) => `${v}%`,
  },
  {
    key: "aov",
    ask: "What is your average order value?",
    unit: "an order",
    min: 200,
    max: 5000,
    step: 50,
    fmt: inr,
  },
] as const;

type Key = (typeof FIELDS)[number]["key"];
type Values = Record<Key, number>;

const DEFAULTS: Values = { checkouts: 4000, done: 35, phone: 60, aov: 900 };
const WIN = [
  { label: "1 in 20", value: 1 / 20 },
  { label: "1 in 12", value: 1 / 12 },
  { label: "1 in 8", value: 1 / 8 },
];

/**
 * "What abandoned checkouts cost you", built like RtoCalculator: a WhatsApp thread
 * where the visitor answers by dragging the slider inside each reply bubble.
 * With `shareable`, the inputs are read from and written to the URL
 * (?checkouts=&done=&phone=&aov=&win=) so a filled-in link can be sent to a prospect.
 */
export default function LostSalesCalculator({
  shareable = false,
  headingLevel = "h3",
}: {
  shareable?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const id = useId();
  const used = useRef(false);
  const [v, setV] = useState<Values>(DEFAULTS);
  const [win, setWin] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!shareable) return;
    const q = new URLSearchParams(window.location.search);
    const next = { ...DEFAULTS };
    for (const f of FIELDS) {
      const n = Number(q.get(f.key));
      if (q.has(f.key) && Number.isFinite(n)) next[f.key] = Math.min(f.max, Math.max(f.min, n));
    }
    setV(next);
    const w = Number(q.get("win"));
    if (q.has("win") && Number.isInteger(w) && w >= 0 && w < WIN.length) setWin(w);
  }, [shareable]);

  // Only touch the URL once someone moves a slider, so a plain visit keeps a clean URL.
  function update(nextV: Values, nextWin: number) {
    setV(nextV);
    setWin(nextWin);
    if (!used.current) {
      used.current = true;
      track("calculator_used", { page: shareable ? "lost-sales-calculator" : "lost-sales-embed" });
    }
    if (!shareable) return;
    const q = new URLSearchParams({
      ...Object.fromEntries(Object.entries(nextV).map(([k, n]) => [k, String(n)])),
      win: String(nextWin),
    });
    window.history.replaceState(null, "", `${window.location.pathname}?${q}`);
  }

  const left = v.checkouts * (1 - v.done / 100);
  const inCarts = left * v.aov;
  const won = left * (v.phone / 100) * WIN[win].value;
  const recovered = won * v.aov;

  return (
    <div className="card overflow-hidden" role="group" aria-labelledby={`${id}-title`}>
      <div className="flex items-center gap-2.5 border-b border-line px-[18px] py-3.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-avatar" aria-hidden>
          <Mark className="h-[18px] w-[18px] text-lime" />
        </span>
        <div>
          <Heading id={`${id}-title`} className="text-[15px] leading-tight font-semibold">
            What abandoned checkouts cost you
          </Heading>
          <p className="text-[12px] text-dim">Lost sales calculator · monthly</p>
        </div>
        <span className="ml-auto hidden rounded-full border border-accent/25 px-2.5 py-1 text-[12px] text-accent xs:block">
          Estimate
        </span>
      </div>

      <div className="dot-bg flex flex-col gap-1.5 px-3 py-5 sm:px-[18px]">
        {FIELDS.map((f, i) => {
          const value = v[f.key];
          const pct = ((value - f.min) / (f.max - f.min)) * 100;
          return (
            <Fragment key={f.key}>
              <label htmlFor={`${id}-${f.key}`} className={`msg msg-in calc-msg ${i ? "mt-3" : ""}`}>
                {f.ask}
                {"hint" in f && <span className="block text-[12.5px] text-muted">{f.hint}</span>}
              </label>
              <div className="msg msg-out calc-msg calc-answer">
                <output htmlFor={`${id}-${f.key}`} className="flex items-baseline gap-1.5">
                  <b className="text-[20px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{f.fmt(value)}</b>
                  <span className="text-[13.5px]">{f.unit}</span>
                </output>
                <input
                  id={`${id}-${f.key}`}
                  type="range"
                  className="range-ink"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={value}
                  aria-valuetext={`${f.fmt(value)} ${f.unit}`}
                  onChange={(e) => update({ ...v, [f.key]: Number(e.target.value) }, win)}
                  style={{ "--p": `${pct}%` } as React.CSSProperties}
                />
              </div>
            </Fragment>
          );
        })}

        <p id={`${id}-win`} className="msg msg-in calc-msg mt-3">
          How many of the shoppers with a number would a WhatsApp follow up win back?
          <span className="block text-[12.5px] text-muted">Your own assumption</span>
        </p>
        <div className="quick-replies calc-replies" role="group" aria-labelledby={`${id}-win`}>
          {WIN.map((p, i) => (
            <button key={p.label} type="button" aria-pressed={i === win} onClick={() => update(v, i)}>
              {p.label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-1.5" aria-live="polite">
          <p className="msg msg-in calc-msg flex gap-2.5">
            <Mark className="mt-[3px] h-4 w-4 shrink-0 text-accent" />
            <span>
              That’s <b className="font-semibold text-text">{count(left)} shoppers</b> leaving checkout every month,
              with <b className="font-semibold text-text">{inr(inCarts)}</b> in their carts.
            </span>
          </p>
          <div className="msg msg-in calc-msg flex gap-2.5">
            <Mark className="mt-[3px] h-4 w-4 shrink-0 text-accent" />
            <div>
              <p className="text-[13.5px] text-muted">Won back every month</p>
              <p className="mt-1 text-[clamp(34px,9vw,42px)] leading-none font-bold tracking-[-0.045em] text-accent tabular-nums">
                {inr(recovered)}
              </p>
              <p className="mt-1.5 text-[13.5px] text-muted">
                {count(won)} orders · {inr(recovered * 12)} a year
              </p>
            </div>
          </div>
        </div>

        <p className="msg-sys note mt-4">Illustrative. On the audit we run this with your real checkout data.</p>
      </div>

      {shareable && (
        <div className="flex items-center justify-between gap-4 border-t border-line px-[18px] py-3.5">
          <span className="text-[13.5px] text-dim">Your numbers are saved in the link.</span>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(window.location.href);
                track("calculator_link_copied");
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              } catch {
                /* clipboard blocked: the URL bar already has the link */
              }
            }}
            className="btn btn-ghost btn-sm shrink-0"
          >
            {copied ? "Link copied" : "Copy link"}
          </button>
        </div>
      )}
    </div>
  );
}
