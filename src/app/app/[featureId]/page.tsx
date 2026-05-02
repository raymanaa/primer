import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtifactCascade } from "@/components/artifact-cascade";
import { FEATURES, fmtDate, getFeature, statusConfig } from "@/lib/features";

export function generateStaticParams() {
  return FEATURES.map((f) => ({ featureId: f.slug }));
}

export const dynamicParams = false;

export default async function FeaturePage({
  params,
}: {
  params: Promise<{ featureId: string }>;
}) {
  const { featureId } = await params;
  const feature = getFeature(featureId);
  if (!feature) notFound();
  const st = statusConfig(feature.status);

  return (
    <div className="mx-auto max-w-[1360px] px-6 pt-6 pb-24 md:px-8">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <Link
          href="/app"
          className="inline-flex items-center gap-1.5 text-[12px] text-ink-3 hover:text-ink transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span className="label !text-[10px]">All launches</span>
        </Link>
        <span className="mono text-[10.5px] text-ink-3">PRIMER · {feature.id.toUpperCase()}</span>
      </div>

      <header className="pt-10 pb-6">
        <div className="flex items-baseline gap-3">
          <span
            className="mono text-[10.5px] font-semibold tracking-[0.16em]"
            style={{ color: st.ink }}
          >
            {st.label}
          </span>
          <span className="mono text-[11px] text-ink-3 tabular-nums">
            ships {fmtDate(feature.shipsOn)}
          </span>
        </div>
        <h1 className="display mt-3 text-[40px] leading-[1.02] tracking-[-0.018em] text-ink md:text-[58px]">
          {feature.title}.
        </h1>
        <p className="display-italic mt-2 text-[17px] text-ink-2">
          {feature.audience}
        </p>
      </header>

      <ArtifactCascade features={[feature]} />
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ featureId: string }>;
}) {
  const { featureId } = await params;
  const f = getFeature(featureId);
  if (!f) return { title: "Feature · Primer" };
  return { title: `${f.title} · Primer`, description: f.brief };
}
