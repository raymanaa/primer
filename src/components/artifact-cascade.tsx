"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Clapperboard,
  Mail,
  Newspaper,
} from "lucide-react";
import { useState } from "react";
import {
  type Artifact,
  type ArtifactKind,
  type Feature,
  fmtDate,
  statusConfig,
} from "@/lib/features";

const ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number; style?: React.CSSProperties }>> = {
  newspaper: Newspaper,
  "book-open": BookOpen,
  clapperboard: Clapperboard,
  briefcase: Briefcase,
  mail: Mail,
};

/**
 * ArtifactCascade — inline product component (rule 2). Tabs across
 * features, shows the 5 artifact cards in a horizontal cascade; clicking
 * a card opens the full artifact below.
 */
export function ArtifactCascade({ features }: { features: Feature[] }) {
  const [activeId, setActiveId] = useState(features[0].id);
  const [openArtifact, setOpenArtifact] = useState<ArtifactKind | null>(null);
  const active = features.find((f) => f.id === activeId) ?? features[0];
  const openA =
    openArtifact != null
      ? active.artifacts.find((a) => a.kind === openArtifact)
      : active.artifacts[0];

  const st = statusConfig(active.status);

  return (
    <div className="border border-line bg-card rounded-[6px] overflow-hidden">
      {/* Feature tabs */}
      <div className="flex items-stretch border-b border-line overflow-x-auto">
        {features.map((f) => {
          const isActive = f.id === activeId;
          const stf = statusConfig(f.status);
          return (
            <button
              key={f.id}
              onClick={() => {
                setActiveId(f.id);
                setOpenArtifact(null);
              }}
              className={[
                "shrink-0 min-w-[280px] px-5 py-3.5 text-left border-r border-line last:border-r-0 transition-colors",
                isActive ? "bg-paper-2/70" : "bg-card hover:bg-paper-2/30",
              ].join(" ")}
              style={isActive ? { boxShadow: "inset 0 -3px 0 0 var(--accent)" } : undefined}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span
                  className="mono text-[9.5px] font-semibold tracking-[0.16em]"
                  style={{ color: stf.ink }}
                >
                  {stf.label}
                </span>
                <span className="mono text-[9.5px] text-ink-3 tabular-nums">
                  {fmtDate(f.shipsOn)}
                </span>
              </div>
              <div className="display mt-1 text-[20px] text-ink leading-tight">
                {f.title}
              </div>
              <div className="mt-0.5 text-[11.5px] text-ink-3">
                {f.audience}
              </div>
            </button>
          );
        })}
      </div>

      {/* Header row */}
      <motion.div
        key={active.id}
        initial={{ opacity: 0, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 border-b border-line px-6 py-4 bg-paper-2/30"
      >
        <div className="flex items-center gap-4">
          <img
            src={active.pmm.avatar}
            alt={active.pmm.name}
            className="h-10 w-10 rounded-full border border-line object-cover filter grayscale-[0.1]"
            loading="lazy"
          />
          <div className="min-w-0 flex-1">
            <div className="label">The brief</div>
            <p className="text-[13.5px] leading-[1.6] text-ink-2 italic mt-1 max-w-[66ch]">
              &ldquo;{active.brief}&rdquo;
            </p>
            <div className="mono text-[10.5px] text-ink-3 mt-1">
              {active.pmm.name} · {active.pmm.role}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Artifact cascade */}
      <div className="relative grid grid-cols-2 md:grid-cols-5 gap-3 p-5 bg-paper-2/20">
        {active.artifacts.map((a, i) => (
          <ArtifactCard
            key={a.kind}
            artifact={a}
            index={i}
            isActive={(openA?.kind ?? active.artifacts[0].kind) === a.kind}
            onOpen={() => setOpenArtifact(a.kind)}
          />
        ))}
      </div>

      {/* Full artifact drawer */}
      {openA && (
        <motion.div
          key={openA.kind}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-line px-6 py-6 md:px-8 md:py-8"
        >
          <div className="flex items-baseline justify-between mb-3">
            <div className="flex items-baseline gap-2">
              <span className="mono text-[10px] tracking-[0.14em] text-ink-3">
                ARTIFACT
              </span>
              <span className="display text-[22px] text-ink leading-tight">
                {openA.label}.
              </span>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(openA.body).catch(() => {});
              }}
              className="text-[11px] text-ink-3 hover:text-ink transition-colors"
            >
              Copy →
            </button>
          </div>
          <div className="prose prose-sm max-w-[72ch] text-[13.5px] leading-[1.7] text-ink whitespace-pre-line">
            {openA.body}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function ArtifactCard({
  artifact,
  index,
  isActive,
  onOpen,
}: {
  artifact: Artifact;
  index: number;
  isActive: boolean;
  onOpen: () => void;
}) {
  const Icon = ICONS[artifact.icon] ?? Newspaper;
  return (
    <motion.button
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      onClick={onOpen}
      className={[
        "group relative flex flex-col gap-2 text-left border bg-card rounded-[5px] px-3.5 py-3 transition-all",
        isActive ? "border-ink shadow-[0_4px_12px_rgba(14,22,20,0.08)]" : "border-line hover:border-line-2",
      ].join(" ")}
    >
      <div className="flex items-baseline justify-between">
        <Icon
          className="h-4 w-4"
          strokeWidth={1.75}
          style={{ color: isActive ? "var(--accent)" : "var(--ink-2)" }}
        />
        <span className="mono text-[9.5px] tabular-nums text-ink-3">0{index + 1}</span>
      </div>
      <div className="display text-[16px] text-ink leading-tight">
        {artifact.label}.
      </div>
      <div className="text-[11.5px] text-ink-3 leading-[1.5] line-clamp-3">
        {artifact.preview}
      </div>
      {isActive && (
        <span
          aria-hidden
          className="absolute -top-[5px] right-3 h-[10px] w-[10px] rounded-full"
          style={{ background: "var(--accent)" }}
        />
      )}
    </motion.button>
  );
}
