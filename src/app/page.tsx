import Link from "next/link";
import { MarketingFooter } from "@/components/marketing-footer";
import { MarketingNav } from "@/components/marketing-nav";
import { FEATURES } from "@/lib/features";

export default function Landing() {
  const feature = FEATURES[0]; // SAML SSO
  const artifacts = feature.artifacts;

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <MarketingNav />

      <section className="flex-1">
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

            {/* Small stack of artifact tiles — lifted from ArtifactCascade */}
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
                    <span className="mono text-[9.5px] text-ink-3 tracking-[0.14em]">
                      0{i + 1} · {a.kind}
                    </span>
                    <span
                      aria-hidden
                      className="h-[8px] w-[8px] rounded-full"
                      style={{ background: "var(--accent)" }}
                    />
                  </div>
                  <div className="display mt-0.5 text-[15px] text-ink leading-tight">
                    {a.label}.
                  </div>
                  <div className="text-[11px] text-ink-3 leading-[1.4] truncate">
                    {a.preview}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-y border-line">
          <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Step n="01" verb="Brief" detail="One source of truth" />
            <Step n="02" verb="Fan out" detail="Five voices in parallel" />
            <Step n="03" verb="Redline" detail="Edit one, others realign" />
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}

function Step({ n, verb, detail }: { n: string; verb: string; detail: string }) {
  return (
    <div>
      <div className="mono text-[10.5px] text-ink-3 tracking-[0.16em]">{n}</div>
      <div className="display mt-1 text-[26px] leading-none text-ink">{verb}.</div>
      <div className="mt-1 text-[13px] text-ink-2">{detail}</div>
    </div>
  );
}
