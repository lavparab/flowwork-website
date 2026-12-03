export const PROCESS = [
  {
    title: "15-minute audit",
    detail: "We leave a cart on your store to see what happens, look at your checkout, COD share and chats, and tell you what we would fix first.",
  },
  {
    title: "Map and build",
    detail: "We map your store, catalogue, FAQs and policies, then write every flow in your brand voice.",
  },
  {
    title: "You approve",
    detail: "You read every message before a customer does. Nothing goes live without your sign-off.",
  },
  {
    title: "Live on your number",
    detail: "Running on your own WhatsApp Business number in 7 days for Lost Sales Rescue, and up to 4 weeks for the bigger packages.",
  },
];

export default function ProcessSteps({ steps = PROCESS }: { steps?: { title: string; detail: string }[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col bg-canvas p-7">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-[13px] text-accent tabular-nums">
            0{i + 1}
          </span>
          <h3 className="mt-5 text-[21px] sm:mt-10 font-semibold tracking-[-0.03em]">{s.title}</h3>
          <p className="mt-2 text-[15px] text-muted">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}
