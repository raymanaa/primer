import Link from "next/link";
import { MarketingFooter } from "@/components/marketing-footer";
import { MarketingNav } from "@/components/marketing-nav";

export const metadata = {
  title: "Method · Primer",
  description: "How one brief becomes five artifacts.",
};

const STAGES = [
  {
    n: "01",
    verb: "Brief",
    detail:
      "Paste a feature brief, link a Linear ticket, or import from Notion. The brief is the single source of truth for everything downstream.",
  },
  {
    n: "02",
    verb: "Fan out",
    detail:
      "Five artifacts generated in parallel: release notes, help doc, demo script, sales enablement, customer email. Each has its own style guide; none copies another.",
  },
  {
    n: "03",
    verb: "Align",
    detail:
      "Every artifact cites back to the brief. If a claim changes downstream, the brief highlights the drift. Edit one; Primer knows which sentences now conflict.",
  },
  {
    n: "04",
    verb: "Redline",
    detail:
      "Edit any artifact directly. The change is diffed against the brief; the other four artifacts either agree, or Primer offers a targeted re-draft of the affected sentences.",
  },
  {
    n: "05",
    verb: "Re-align",
    detail:
      "Edit the brief. Only the sentences that depend on what changed re-draft. The parts you already liked stay.",
  },
  {
    n: "06",
    verb: "Ship",
    detail:
      "Export to your docs tool, your CRM, your help center. Primer does not own the publish step — just the drafting and alignment.",
  },
];

export default function Method() {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <MarketingNav />
      <section className="flex-1">
        <div className="mx-auto max-w-[920px] px-6 md:px-10 pt-20 pb-16 md:pt-28">
          <div className="label">The method</div>
          <h1 className="display mt-4 text-[48px] leading-[1.05] tracking-[-0.02em] text-ink md:text-[72px]">
            One brief.{" "}
            <span className="display-italic" style={{ color: "var(--accent)" }}>
              Five voices.
            </span>
          </h1>
          <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.75] text-ink-2">
            Six stages. The goal is alignment, not regeneration — Primer edits the sentences that need to change, not the whole doc.
          </p>

          <ol className="mt-14 divide-y divide-line border-y border-line">
            {STAGES.map((s) => (
              <li
                key={s.n}
                className="grid grid-cols-1 md:grid-cols-[80px_1fr] gap-3 md:gap-10 py-7 items-baseline"
              >
                <span className="mono text-[12px] text-ink-3 tabular-nums tracking-[0.16em]">{s.n}</span>
                <div>
                  <div className="display text-[24px] leading-[1.2] text-ink">{s.verb}.</div>
                  <p className="mt-2 text-[14.5px] leading-[1.75] text-ink-2 max-w-[62ch]">
                    {s.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-14 border-t-2 border-ink pt-6 flex flex-wrap items-baseline justify-between gap-4">
            <p className="display-italic text-[16px] text-ink-2 max-w-[52ch]">
              The first draft is never the ship draft. Primer gets you to hour two, not hour ten.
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
