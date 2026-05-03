import Link from "next/link";
import { MarketingFooter } from "@/components/marketing-footer";
import { MarketingNav } from "@/components/marketing-nav";

export const metadata = {
  title: "Pricing · Primer",
  description: "Priced per launch, not per seat.",
};

export default function Pricing() {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <MarketingNav />
      <section className="flex-1">
        <div className="mx-auto max-w-[900px] px-6 md:px-10 pt-20 pb-16 md:pt-28">
          <div className="label">Pricing</div>
          <h1 className="display mt-4 text-[48px] leading-[1.05] tracking-[-0.02em] text-ink md:text-[72px]">
            Priced per launch,{" "}
            <span className="display-italic" style={{ color: "var(--accent)" }}>
              not per seat.
            </span>
          </h1>
          <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.75] text-ink-2">
            PMMs launch between 2 and 8 features a month. Primer is priced so the bill tracks activity, not headcount.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Tier
              name="Solo"
              price="Free"
              caveat="5 launches / mo"
              lines={[
                "All 5 artifact types",
                "Default style guides",
                "Export to Notion / Docs",
                "Public changelog of the drafts",
              ]}
            />
            <Tier
              name="Team"
              price="$79"
              caveat="per month · unlimited"
              lines={[
                "Unlimited launches",
                "Custom brand voice trained from 10 examples",
                "Intercom + Linear integrations",
                "Shared launches across PMMs",
              ]}
              featured
            />
            <Tier
              name="Company"
              price="$299"
              caveat="per month · team of 8"
              lines={[
                "Everything in Team",
                "Custom artifact template (#6, #7 …)",
                "SSO + audit log",
                "Priority review queue",
              ]}
            />
          </div>

          <section className="mt-14 border-t-2 border-ink pt-6">
            <div className="label">What we don&apos;t charge for</div>
            <ul className="mt-4 text-[14px] leading-[1.75] text-ink-2 space-y-2 max-w-[62ch]">
              <li>— Extra PMMs. If your team grows from 2 to 8, your bill does not triple.</li>
              <li>— Artifact exports. The drafts are yours the moment they render.</li>
              <li>— &ldquo;AI credits&rdquo; that expire quarterly.</li>
            </ul>
          </section>

          <div className="mt-14 flex flex-wrap items-baseline justify-between gap-4">
            <p className="display-italic text-[16px] text-ink-2 max-w-[52ch]">
              Three launches a month on Free. Eight launches on Team. Your choice by Monday.
            </p>
            <Link
              href="/app/new"
              className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-2.5 text-[13px] rounded-[3px] hover:bg-ink-2 transition-colors"
            >
              Draft a launch
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}

function Tier({
  name,
  price,
  caveat,
  lines,
  featured,
}: {
  name: string;
  price: string;
  caveat: string;
  lines: string[];
  featured?: boolean;
}) {
  return (
    <div className={`border ${featured ? "border-ink border-2" : "border-line"} bg-card rounded-[4px] p-5`}>
      <div className="label">{name}</div>
      <div className="flex items-baseline gap-2 mt-3">
        <span className="display text-[40px] leading-none text-ink tabular-nums">{price}</span>
        <span className="mono text-[10.5px] text-ink-3 tracking-[0.1em]">{caveat}</span>
      </div>
      <ul className="mt-5 flex flex-col gap-2 text-[13px] text-ink-2 leading-[1.55]">
        {lines.map((l, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden className="text-ink-4">·</span>
            <span>{l}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
