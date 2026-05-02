import Link from "next/link";
import { FEATURES, fmtDate, statusConfig } from "@/lib/features";

export default function FeaturesIndex() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 pt-10 pb-24 md:px-8">
      <div className="flex items-baseline justify-between border-b border-ink pb-3">
        <span className="label">Features · launches</span>
        <span className="mono text-[10.5px] text-ink-3 tabular-nums">{todayLong()}</span>
      </div>

      <h1 className="display mt-10 text-[48px] leading-[1.02] tracking-[-0.018em] text-ink md:text-[68px]">
        Your <span className="display-italic">launches.</span>
      </h1>
      <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.75] text-ink-2">
        Every feature you&apos;re shipping, with its five artifacts. Click
        a feature to read its cascade.
      </p>

      <ol className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
        {FEATURES.map((f) => {
          const st = statusConfig(f.status);
          return (
            <li key={f.id}>
              <Link
                href={`/app/${f.slug}/`}
                className="group block border border-line bg-card rounded-[5px] px-5 py-5 hover:border-line-2 transition-colors h-full"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className="mono text-[9.5px] font-semibold tracking-[0.16em]"
                    style={{ color: st.ink }}
                  >
                    {st.label}
                  </span>
                  <span className="mono text-[10.5px] text-ink-3 tabular-nums">
                    {fmtDate(f.shipsOn)}
                  </span>
                </div>
                <div className="display mt-2 text-[24px] leading-tight text-ink">
                  {f.title}.
                </div>
                <div className="text-[12px] text-ink-3 mt-1">{f.audience}</div>
                <p className="mt-3 text-[12.5px] leading-[1.6] text-ink-2 italic line-clamp-2">
                  &ldquo;{f.brief}&rdquo;
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <img
                    src={f.pmm.avatar}
                    alt={f.pmm.name}
                    className="h-6 w-6 rounded-full border border-line object-cover filter grayscale-[0.1]"
                    loading="lazy"
                  />
                  <span className="mono text-[10.5px] uppercase tracking-[0.08em] text-ink">
                    {f.pmm.name}
                  </span>
                  <span aria-hidden className="text-ink-4">·</span>
                  <span className="text-[11px] text-ink-3">{f.pmm.role}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function todayLong() {
  return new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }).toUpperCase();
}
