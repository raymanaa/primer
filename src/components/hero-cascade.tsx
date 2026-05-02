"use client";

/**
 * HeroCascade — animated project-specific diagram for Primer.
 *
 * Rule 2: a single feature brief "fans out" into 5 artifact cards on a
 * 14s CSS-keyframe loop. The brief card sits center-left with a
 * pulsing magenta SHIPS-TODAY pin; five cards slide in from behind it
 * stagger-animated, each with an emerald checkmark that materializes
 * after its card lands. Then a fade and restart.
 */
export function HeroCascade() {
  return (
    <div className="relative w-full">
      <div className="relative mx-auto max-w-[1100px] border border-line bg-card rounded-[6px] overflow-hidden">
        {/* Top-bar */}
        <div className="flex items-center justify-between border-b border-line bg-paper-2/40 px-5 py-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="relative inline-flex h-[8px] w-[8px] rounded-full ships-pulse"
              style={{ background: "var(--magenta)" }}
            />
            <span
              className="mono text-[9.5px] tracking-[0.14em]"
              style={{ color: "var(--magenta)" }}
            >
              SHIPS TODAY · SAML SSO · ENTERPRISE
            </span>
          </div>
          <span className="label !text-[9.5px]">PRIMER v0.9</span>
        </div>

        <div className="grid grid-cols-[280px_1fr] gap-6 px-6 py-6 md:px-10 md:py-8">
          {/* Brief card */}
          <div className="brief-card relative border-2 border-ink bg-card rounded-[5px] px-4 py-4">
            <div className="label">The brief</div>
            <div className="display mt-2 text-[19px] leading-tight text-ink">
              SAML single sign-on.
            </div>
            <p className="text-[12px] text-ink-2 leading-[1.55] mt-2">
              Ships Monday on Enterprise. Okta, Azure AD, Google Workspace.
              SCIM provisioning in public beta.
            </p>
            <div className="mt-3 mono text-[10px] text-ink-3">
              Maya Alves · PMM · Enterprise
            </div>
            <span
              aria-hidden
              className="absolute -top-3 -right-3 inline-flex items-center px-2 py-1 rounded-[3px] mono text-[9.5px] tracking-[0.16em] text-paper ships-pulse"
              style={{ background: "var(--magenta)", transform: "rotate(4deg)" }}
            >
              SHIPS · APR 24
            </span>
          </div>

          {/* 5 artifact cards — cascade in */}
          <div className="relative h-[340px] md:h-[360px]">
            <ArtCard index={0} label="Release notes" preview="Enterprise customers can now configure SAML..." />
            <ArtCard index={1} label="Help doc"       preview="Setting up SAML with your identity provider..." />
            <ArtCard index={2} label="Demo script"    preview="[AE opens Settings → Security] 'This is...'"   />
            <ArtCard index={3} label="Sales enable"   preview="Positioning: anchor for Team → Enterprise..."   />
            <ArtCard index={4} label="Customer email" preview="Hi [name], quick update — SAML SSO is..."       />
          </div>
        </div>

        {/* Bottom meter */}
        <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[11px] text-ink-3">
          <span className="mono">
            1 brief · 5 artifacts · drafted in 47 seconds
          </span>
          <span className="mono tracking-[0.12em]">PIPELINE v0.9 · aligned</span>
        </div>
      </div>

      <style>{`
        .art-card {
          position: absolute;
          left: 0;
          width: 260px;
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 5px;
          padding: 10px 12px;
          opacity: 0;
          transform: translateX(-30px) scale(0.9);
          animation: art-cascade 14s linear infinite both;
          box-shadow: 0 1px 3px rgba(14, 22, 20, 0.04);
        }
        .art-check {
          position: absolute;
          top: -6px;
          right: -6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 18px;
          height: 18px;
          border-radius: 999px;
          background: var(--accent);
          color: var(--paper);
          font-size: 10px;
          font-weight: 600;
          opacity: 0;
          animation: check-pop 14s linear infinite both;
        }
        @keyframes art-cascade {
          0%, 5%    { opacity: 0; transform: translateX(-30px) scale(0.9); }
          18%       { opacity: 1; transform: translateX(0) scale(1);       }
          88%       { opacity: 1; transform: translateX(0) scale(1);       }
          94%, 100% { opacity: 0; transform: translateX(-8px) scale(0.95); }
        }
        @keyframes check-pop {
          0%, 18%   { opacity: 0; transform: scale(0.5); }
          26%       { opacity: 1; transform: scale(1.2); }
          30%       { transform: scale(1);   }
          88%       { opacity: 1; transform: scale(1); }
          94%, 100% { opacity: 0; transform: scale(0.95); }
        }

        .brief-card {
          animation: brief-life 14s linear infinite both;
        }
        @keyframes brief-life {
          0%, 2%    { opacity: 0; transform: translateY(4px); }
          8%        { opacity: 1; transform: translateY(0);   }
          88%       { opacity: 1; transform: translateY(0);   }
          94%, 100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function ArtCard({
  index,
  label,
  preview,
}: {
  index: number;
  label: string;
  preview: string;
}) {
  const left = 20 + index * 24;
  const top = index * 58;
  const delay = 1.2 + index * 0.45;
  const checkDelay = 1.2 + index * 0.45 + 0.55;
  return (
    <div
      className="art-card"
      style={{
        top: `${top}px`,
        left: `${left}px`,
        animationDelay: `${delay}s`,
      }}
    >
      <div className="flex items-baseline justify-between">
        <span className="mono text-[9.5px] text-ink-3 tracking-[0.14em]">
          0{index + 1}
        </span>
        <span className="mono text-[9px] text-ink-3 tabular-nums">
          {["release-notes", "help-doc", "demo-script", "sales-enable", "customer-email"][index]}
        </span>
      </div>
      <div className="display text-[16px] text-ink leading-tight mt-1">
        {label}.
      </div>
      <p className="text-[11px] text-ink-2 leading-[1.45] mt-1.5 truncate">
        {preview}
      </p>
      <span className="art-check" style={{ animationDelay: `${checkDelay}s` }}>
        ✓
      </span>
    </div>
  );
}
