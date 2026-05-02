import Link from "next/link";
import { ArtifactCascade } from "@/components/artifact-cascade";
import { HeroCascade } from "@/components/hero-cascade";
import { MarketingFooter } from "@/components/marketing-footer";
import { MarketingNav } from "@/components/marketing-nav";
import { FEATURES } from "@/lib/features";

export default function Landing() {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <MarketingNav />

      <section className="mx-auto w-full max-w-[1240px] px-6 pt-14 md:px-8 md:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-14">
          <div>
            <div className="label mb-4">CONTENT MULTIPLICATION · BETA</div>
            <h1 className="display text-[60px] leading-[0.98] tracking-[-0.018em] text-ink md:text-[108px]">
              One brief.
              <br />
              <span className="display-italic" style={{ color: "var(--accent)" }}>
                Five artifacts.
              </span>
              <br />
              <span className="display">Forty-seven seconds.</span>
            </h1>
            <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.75] text-ink-2">
              Every product launch demands release notes, a help doc, a
              demo script, a sales enablement brief, and a customer email.
              Primer drafts all five in one pass from a single feature
              brief — stylistically appropriate, internally consistent,
              ready for redline.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/app/new"
                className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 text-[14px] rounded-[3px] hover:bg-ink-2 transition-colors"
              >
                <span>Draft a launch</span>
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/app/f-saml"
                className="inline-flex items-center gap-2 border border-line bg-card px-5 py-3 text-[14px] text-ink-2 rounded-[3px] hover:border-line-2 hover:text-ink transition-colors"
              >
                See a sample launch
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-3 text-[11.5px] text-ink-3">
              <Stat value="5" unit="artifacts" label="Every launch. Same shape." />
              <Stat value="47s" unit="first draft" label="Briefing → five cards" />
              <Stat value="1" unit="source of truth" label="Edit one, the rest realign" />
            </div>
          </div>

          <figure className="relative">
            <div className="relative border border-line bg-card rounded-[5px] px-5 py-5 max-w-[420px] ml-auto">
              <div className="flex items-baseline justify-between">
                <span className="label" style={{ color: "var(--magenta)" }}>
                  SHIPS TODAY
                </span>
                <span className="mono text-[10px] text-ink-3">APR 24 · SAML</span>
              </div>
              <div className="rule my-3" />
              <p className="display-italic text-[20px] leading-[1.3] text-ink">
                &ldquo;I used to block a full day for every launch. Now I
                spend that day redlining, not rewriting.&rdquo;
              </p>
              <div className="rule my-3" />
              <div className="flex items-baseline justify-between text-[11px] text-ink-3">
                <span className="mono uppercase tracking-[0.1em] text-ink">P. PATEL</span>
                <span>PMM · Compliance</span>
              </div>
            </div>
          </figure>
        </div>

        <div className="mt-20">
          <HeroCascade />
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 md:px-8 pt-24 pb-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
          <div>
            <div className="label">The method</div>
            <h2 className="display mt-3 text-[36px] leading-[1.05] tracking-[-0.018em] text-ink md:text-[52px]">
              Consistency is <span className="display-italic">the product.</span>
            </h2>
          </div>
          <div className="text-[15.5px] leading-[1.8] text-ink-2 max-w-[62ch]">
            Five artifacts from one source: release notes that agree with
            the help doc, a demo script that matches the sales enablement,
            a customer email that uses the same phrasing your CS team
            trained on. Primer is not five generators. Primer is one brief
            that fans out, with every downstream edit respecting the
            brief — and every brief edit propagating back to the
            downstreams.
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 md:px-8 pt-14 pb-10">
        <div className="mb-5 flex items-baseline justify-between">
          <div className="label">Specimen · Artifact cascade</div>
          <div className="label !tracking-[0.14em]">
            RENDERED FROM <span className="mono text-ink-2">/app</span> · NOT A SCREENSHOT
          </div>
        </div>
        <ArtifactCascade features={FEATURES} />
        <p className="mt-5 text-[12.5px] leading-[1.65] text-ink-3 max-w-[62ch]">
          Same component the in-app reader uses. Tabs between three
          features (shipped / drafting / planned). Click any artifact card
          to read the full drafted content.
        </p>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 md:px-8 pt-20 pb-4">
        <div className="max-w-[900px]">
          <div className="label">For the PMM, not the copywriter.</div>
          <h2 className="display mt-3 text-[36px] leading-[1.08] tracking-[-0.018em] text-ink md:text-[52px]">
            Ship on Monday, <span className="display-italic">not Thursday.</span>
          </h2>
          <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.75] text-ink-2">
            Writing tools optimize for one long document. Primer optimizes
            for five short ones, because that&apos;s what a launch needs.
            Your release notes don&apos;t need to be better than a human&apos;s
            — they need to be out on time, aligned with the demo script,
            and close enough for you to redline by 4pm.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Pillar num="01" title="One brief." body="A single source of truth. Edit the brief; the five artifacts re-render in parallel." />
            <Pillar num="02" title="Five voices." body="Release notes punchy. Help doc structural. Demo script dialogic. Each artifact has its own style guide." />
            <Pillar num="03" title="Redline, not rewrite." body="The first draft is never the ship draft. The ship draft is yours, and Primer gets you to hour two instead of hour five." />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 md:px-8 pt-24 pb-4">
        <div className="mx-auto max-w-[740px] text-center">
          <div className="label">Monday · 9:00 AM</div>
          <h2 className="display mt-4 text-[44px] leading-[1.05] tracking-[-0.018em] text-ink md:text-[68px]">
            Your feature brief.{" "}
            <span className="display-italic" style={{ color: "var(--accent)" }}>
              Your five artifacts.
            </span>
          </h2>
          <p className="mt-5 text-[16px] leading-[1.7] text-ink-2">
            Paste the brief. Pick what you redline. Ship.
          </p>
          <div className="mt-8 inline-flex items-center gap-3">
            <Link
              href="/app/new"
              className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3 text-[14px] rounded-[3px] hover:bg-ink-2 transition-colors"
            >
              <span>Draft a launch</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}

function Stat({ value, unit, label }: { value: string; unit: string; label: string }) {
  return (
    <div className="min-w-0">
      <div className="display text-[34px] leading-none tabular-nums text-ink">
        {value}
        <span className="mono text-[11.5px] text-ink-3 ml-1 font-normal">{unit}</span>
      </div>
      <div className="mt-1 text-[11.5px] text-ink-3 max-w-[24ch] italic">{label}</div>
    </div>
  );
}

function Pillar({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <div>
      <div className="mono text-[10.5px] text-ink-3 tabular-nums tracking-[0.16em]">{num}</div>
      <h3 className="display mt-2 text-[24px] leading-[1.2] text-ink md:text-[26px]">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-[1.7] text-ink-2 max-w-[36ch]">{body}</p>
    </div>
  );
}
