import Link from "next/link";
import { MarketingFooter } from "@/components/marketing-footer";
import { MarketingNav } from "@/components/marketing-nav";
import { FEATURES, statusConfig } from "@/lib/features";

export default function Landing() {
  const feature = FEATURES[0];
  const artifacts = feature.artifacts;
  const recent = FEATURES.slice(0, 3);

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <MarketingNav />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section>
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 pt-24 pb-20 md:pt-32">
          <div className="grid grid-cols-1 gap-14 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-16">
            <div>
              <div className="label">Content multiplication for PMMs</div>
              <h1 className="display mt-5 text-[64px] leading-[0.94] tracking-[-0.02em] md:text-[100px]">
                One brief.{" "}
                <span className="display-italic" style={{ color: "var(--accent)" }}>
                  Five artifacts.
                </span>
              </h1>
              <p className="mt-6 max-w-[44ch] text-[16px] leading-[1.65] text-ink-2">
                Release notes, help doc, demo script, sales enablement, customer email. Drafted together. Aligned.
              </p>
              <div className="mt-8">
                <Link
                  href="/app/new"
                  className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 text-[14px] rounded-[3px] hover:bg-ink-2 transition-colors"
                >
                  Draft a launch
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {artifacts.slice(0, 5).map((a, i) => (
                <div
                  key={a.kind}
                  className="border border-line bg-card rounded-[4px] px-3.5 py-2.5"
                  style={{
                    marginLeft: `${i * 10}px`,
                    boxShadow: "0 1px 2px rgba(14,22,20,0.03)",
                  }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="mono text-[9.5px] text-ink-3 tracking-[0.14em]">0{i + 1} · {a.kind}</span>
                    <span aria-hidden className="h-[8px] w-[8px] rounded-full" style={{ background: "var(--accent)" }} />
                  </div>
                  <div className="display mt-0.5 text-[15px] text-ink leading-tight">{a.label}.</div>
                  <div className="text-[11px] text-ink-3 leading-[1.4] truncate">{a.preview}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NUMBERS ──────────────────────────────────────────────────────── */}
      <section className="border-y border-line">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <Stat n="5" label="Artifacts from one feature brief" />
          <Stat n="47s" label="From paste to first draft" />
          <Stat n="1" label="Edit the brief, five drafts realign" />
          <Stat n="0" label="Copywriters auto-fired" />
        </div>
      </section>

      {/* ── PROBLEM ──────────────────────────────────────────────────────── */}
      <Section label="The Monday launch tax">
        <p className="display-italic text-[30px] leading-[1.25] text-ink max-w-[34ch] md:text-[42px]">
          Every launch costs two days of rewriting the same idea five times.
        </p>
        <p className="mt-6 max-w-[60ch] text-[15px] leading-[1.7] text-ink-2">
          Release notes punchy, help doc structural, demo script dialogic, sales enablement positioning-forward, customer email warm. Same source, five voices. PMMs do this by hand every launch because it&apos;s the only way to keep them aligned. Primer does the alignment.
        </p>
      </Section>

      {/* ── WORKFLOW ─────────────────────────────────────────────────────── */}
      <Section label="How a launch comes out">
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          <Move n="01" verb="Brief" detail="Paste a feature brief, or link a Linear ticket. One source of truth." />
          <Move n="02" verb="Fan out" detail="Five artifacts generated in parallel — each in its own voice, citing the brief." />
          <Move n="03" verb="Redline" detail="Edit any artifact. Primer flags any downstream drift back in the brief." />
          <Move n="04" verb="Re-align" detail="Edit the brief. The five artifacts redraft the sentences that depend on what changed — not the whole doc." />
          <Move n="05" verb="Ship" detail="Export to your docs tool, your CRM, your help center. Primer does not own the publish step." />
        </ol>
      </Section>

      {/* ── SIGNATURE MOVES ──────────────────────────────────────────────── */}
      <Section label="Three things only Primer does">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Feature
            title="One brief, five voices."
            body="Each artifact has its own style guide. Release notes don&apos;t read like the demo script. The demo script doesn&apos;t read like the customer email."
          />
          <Feature
            title="Alignment, not regeneration."
            body="Edit one artifact and only the sentences that depend on the change redraft. The parts you already liked stay."
          />
          <Feature
            title="Not a CMS."
            body="Primer drafts; your doc site and sales tools publish. We do not want to be the thirteenth place your content lives."
          />
        </div>
      </Section>

      {/* ── WHO IT'S FOR ─────────────────────────────────────────────────── */}
      <Section label="Made for">
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[14px] leading-[1.65] text-ink-2">
          <Persona title="The solo PMM">
            Series A to C. Three launches a quarter, all five artifacts each time. Primer is the second pair of hands they have not hired yet.
          </Persona>
          <Persona title="The DevRel lead">
            Owns help docs and release notes. Keeps them from drifting from the sales enablement deck.
          </Persona>
          <Persona title="The content-ops manager">
            Runs the content calendar across 6 PMMs. Uses Primer to standardize the artifact stack per launch.
          </Persona>
        </ul>
      </Section>

      {/* ── RECENT ───────────────────────────────────────────────────────── */}
      <Section label="Launches this sprint" right={<Link href="/app" className="mono text-[11px] text-ink-3 hover:text-ink transition-colors">all launches →</Link>}>
        <ul className="border-y border-line divide-y divide-line">
          {recent.map((f) => {
            const st = statusConfig(f.status);
            return (
              <li key={f.id}>
                <Link href={`/app/${f.slug}/`} className="group grid grid-cols-[auto_1fr_auto] gap-5 py-4 items-baseline hover:bg-paper-2/40 transition-colors px-1">
                  <span className="mono text-[10.5px] font-semibold tracking-[0.16em]" style={{ color: st.ink }}>
                    {st.label}
                  </span>
                  <div>
                    <div className="display text-[18px] text-ink leading-tight">{f.title}.</div>
                    <div className="text-[11.5px] text-ink-3 mt-0.5">{f.audience}</div>
                  </div>
                  <span className="mono text-[10.5px] text-ink-3 group-hover:text-ink">open →</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ── VOICE ────────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 py-16">
        <blockquote className="border-l-2 pl-6 max-w-[60ch]" style={{ borderColor: "var(--accent)" }}>
          <p className="display-italic text-[28px] leading-[1.3] text-ink md:text-[34px]">
            &ldquo;I used to block a full day for every launch. Now I spend that day redlining, not rewriting.&rdquo;
          </p>
          <footer className="mt-4 smallcaps mono text-[11px] text-ink-3 tracking-[0.14em]">
            — P. Patel · PMM, compliance · &lt;pilot · not a customer&gt;
          </footer>
        </blockquote>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <Section label="Questions">
        <dl className="divide-y divide-line border-y border-line">
          <Faq q="Does it replace my writer?">
            No. It gets you to hour two instead of hour five. The ship draft is still yours — you redline, not regenerate.
          </Faq>
          <Faq q="Can I add a sixth artifact?">
            Yes, as a custom template. The five built-in artifacts were chosen because they&apos;re what every launch actually needs; custom ones extend the stack.
          </Faq>
          <Faq q="Which style guides does it follow?">
            A default style per artifact type (release notes = short + benefit-forward, demo = dialogic, etc.) plus yours if you upload it. The brand voice is trainable from examples.
          </Faq>
          <Faq q="What does it integrate with?">
            Linear tickets as the input; Notion, Google Docs, and Intercom help center as the output. CRM export is tracked in /changelog.
          </Faq>
          <Faq q="Is the output good enough to ship as-is?">
            No, and that&apos;s intentional. The goal is &ldquo;80% aligned draft in 47 seconds&rdquo; — you ship the last 20%.
          </Faq>
        </dl>
      </Section>

      {/* ── SECOND CTA ───────────────────────────────────────────────────── */}
      <section className="border-t-2 border-ink">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-20 text-center">
          <div className="label">Monday, 9:00 AM</div>
          <h2 className="display mt-3 text-[40px] leading-[1.05] tracking-[-0.018em] text-ink md:text-[54px]">
            Your feature brief.{" "}
            <span className="display-italic" style={{ color: "var(--accent)" }}>
              Your five artifacts.
            </span>
          </h2>
          <div className="mt-8">
            <Link
              href="/app/new"
              className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 text-[14px] rounded-[3px] hover:bg-ink-2 transition-colors"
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

function Section({ label, right, children }: { label: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section>
      <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-16">
        <div className="flex items-baseline justify-between border-b border-line pb-3 mb-8">
          <span className="label">{label}</span>
          {right}
        </div>
        {children}
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="display text-[28px] leading-none tabular-nums text-ink md:text-[32px]">{n}</div>
      <div className="mt-2 text-[11.5px] leading-[1.45] text-ink-3 max-w-[28ch]">{label}</div>
    </div>
  );
}

function Move({ n, verb, detail }: { n: string; verb: string; detail: string }) {
  return (
    <li className="grid grid-cols-[auto_1fr] gap-4 items-baseline">
      <span className="mono text-[11px] text-ink-3 tabular-nums tracking-[0.16em]">{n}</span>
      <div>
        <div className="display text-[22px] leading-none text-ink">{verb}.</div>
        <div className="mt-1 text-[13.5px] leading-[1.6] text-ink-2 max-w-[40ch]">{detail}</div>
      </div>
    </li>
  );
}

function Feature({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="display text-[20px] leading-[1.2] text-ink">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-2 max-w-[36ch]">{body}</p>
    </div>
  );
}

function Persona({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="border-t-2 border-ink pt-3">
      <div className="display text-[18px] leading-tight text-ink">{title}</div>
      <p className="mt-2 max-w-[36ch]">{children}</p>
    </li>
  );
}

function Faq({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-4 md:gap-10 py-5">
      <dt className="display text-[17px] text-ink leading-tight">{q}</dt>
      <dd className="text-[14px] leading-[1.7] text-ink-2 max-w-[62ch]">{children}</dd>
    </div>
  );
}
