/**
 * Primer landing — bright color-forward bento grid
 * (grammar inspired by Figma's landing).
 */
import Link from "next/link";
import { MarketingFooter } from "@/components/marketing-footer";
import { MarketingNav } from "@/components/marketing-nav";
import { FEATURES } from "@/lib/features";

export default function Landing() {
  const feature = FEATURES[0];

  const ARTIFACT_THEMES = [
    { bg: "var(--accent-soft)",  ink: "var(--accent-2)",  tag: "var(--accent)"  },
    { bg: "var(--magenta-soft)", ink: "#7a1a3a",          tag: "var(--magenta)" },
    { bg: "var(--sun-soft)",     ink: "#6a5110",          tag: "var(--sun)"     },
    { bg: "var(--accent-soft)",  ink: "var(--accent-2)",  tag: "var(--accent)"  },
    { bg: "var(--magenta-soft)", ink: "#7a1a3a",          tag: "var(--magenta)" },
  ];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <MarketingNav />

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10 pt-24 pb-12 md:pt-32 text-center">
          <div className="label mb-6">Content multiplication for PMMs</div>

          <h1 className="display text-[72px] leading-[0.94] tracking-[-0.02em] text-ink md:text-[132px]">
            One brief.
            <br />
            <span className="display-italic" style={{ color: "var(--accent)" }}>Five</span>{" "}
            <span className="display-italic" style={{ color: "var(--magenta)" }}>voices.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-[48ch] text-[17px] leading-[1.55] text-ink-2">
            Release notes, help docs, demo scripts, sales enablement, customer emails — drafted together, aligned by default.
          </p>

          <div className="mt-10 flex items-center justify-center gap-3">
            <Link
              href="/app/new"
              className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3 text-[14px] rounded-full hover:bg-ink-2 transition-colors"
            >
              Draft a launch
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/app"
              className="inline-flex items-center gap-2 border border-line bg-card px-5 py-3 text-[14px] text-ink-2 rounded-full hover:border-line-2 hover:text-ink transition-colors"
            >
              See a real launch
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-[1200px] px-6 md:px-10" aria-hidden>
          <div
            className="h-[120px] rounded-[28px]"
            style={{
              background:
                "linear-gradient(120deg, var(--accent-soft) 0%, var(--sun-soft) 30%, var(--magenta-soft) 60%, var(--accent-soft) 100%)",
            }}
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 md:px-10 py-16">
        <div className="flex items-baseline justify-between mb-6">
          <div className="label">A single SAML SSO launch, fanned out</div>
          <div className="mono text-[10.5px] text-ink-3">f-saml · shipping today</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div
            className="md:col-span-5 md:row-span-2 rounded-[18px] p-6 border"
            style={{ background: "var(--ink)", color: "var(--paper)", borderColor: "var(--ink)" }}
          >
            <div className="mono text-[10px] tracking-[0.16em] opacity-70">THE BRIEF</div>
            <div className="display mt-3 text-[24px] leading-tight md:text-[30px]">
              {feature.title}.
            </div>
            <p className="mt-3 text-[13px] leading-[1.6] opacity-80 max-w-[40ch]">
              {feature.brief}
            </p>
            <div className="mt-6 flex items-center gap-2">
              <img
                src={feature.pmm.avatar}
                alt={feature.pmm.name}
                className="h-8 w-8 rounded-full border border-white/20"
                loading="lazy"
              />
              <div>
                <div className="mono text-[10.5px] opacity-80 uppercase tracking-[0.08em]">
                  {feature.pmm.name}
                </div>
                <div className="text-[11px] opacity-60">{feature.pmm.role}</div>
              </div>
            </div>
          </div>

          {feature.artifacts.slice(0, 5).map((a, i) => {
            const theme = ARTIFACT_THEMES[i];
            const span =
              i === 0 ? "md:col-span-7" :
              i === 1 ? "md:col-span-3" :
              i === 2 ? "md:col-span-4" :
              i === 3 ? "md:col-span-4" :
              "md:col-span-3";
            return (
              <div
                key={a.kind}
                className={`rounded-[18px] p-5 border border-line ${span}`}
                style={{ background: theme.bg, color: theme.ink }}
              >
                <div className="flex items-baseline justify-between">
                  <span
                    className="mono text-[10px] font-semibold tracking-[0.14em] uppercase"
                    style={{ color: theme.tag }}
                  >
                    0{i + 1} · {a.kind}
                  </span>
                  <span className="mono text-[10px] opacity-60">draft</span>
                </div>
                <div className="display mt-2 text-[22px] leading-[1.15]">{a.label}.</div>
                <p className="mt-2 text-[12.5px] leading-[1.55] opacity-80 line-clamp-3">
                  {a.preview}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 md:px-10 py-16 border-t border-line">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <Big n="1"   accent="var(--accent)"  label="brief → five drafts aligned" />
          <Big n="47s" accent="var(--magenta)" label="from paste to the first draft" />
          <Big n="0"   accent="var(--sun)"     label="copy you ship without redline" />
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}

function Big({ n, accent, label }: { n: string; accent: string; label: string }) {
  return (
    <div>
      <div
        className="display tabular-nums leading-none text-[80px]"
        style={{ color: accent }}
      >
        {n}
      </div>
      <div className="mt-3 text-[13px] text-ink-2 max-w-[28ch] mx-auto">{label}</div>
    </div>
  );
}
