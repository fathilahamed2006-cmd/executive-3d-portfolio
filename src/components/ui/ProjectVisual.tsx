import type { ProjectVisualKind } from '../../types';

/** Abstract SVG preview per project. No real screenshots exist yet, so none are faked. */
export function ProjectVisual({ kind, accent, label }: { kind: ProjectVisualKind; accent: string; label: string }) {
  return (
    <svg className="visual" viewBox="0 0 320 180" role="img" aria-label={label}>
      <rect width="320" height="180" fill="#101114" />
      <g fill="none" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        {kind === 'office' && (
          <>
            <path d="M40 150 L100 112 H220 L280 150 Z" opacity=".5" />
            <path d="M100 112 V34 H220 V112" opacity=".5" />
            <rect x="112" y="48" width="96" height="40" rx="3" opacity=".35" />
            <rect x="110" y="104" width="100" height="6" rx="2" />
            <rect x="124" y="74" width="34" height="22" rx="2" />
            <rect x="162" y="74" width="34" height="22" rx="2" />
            <path d="M141 96 v8 M179 96 v8" />
            <circle cx="245" cy="128" r="9" opacity=".6" />
          </>
        )}
        {kind === 'rental' && (
          <>
            {[0, 1, 2, 3].flatMap((c) =>
              [0, 1].map((r) => (
                <rect key={`${c}${r}`} x={60 + c * 52} y={38 + r * 44} width="40" height="32" rx="4" opacity=".4" />
              )),
            )}
            <rect x="112" y="82" width="40" height="32" rx="4" fill={accent} fillOpacity=".25" />
            <path d="M60 140 H100 M112 140 H190 M202 140 H260" />
            <path d="M60 146 h40 M112 146 h78 M202 146 h58" opacity=".35" />
          </>
        )}
        {kind === 'chat' && (
          <>
            <rect x="52" y="40" width="130" height="38" rx="14" />
            <rect x="138" y="92" width="130" height="38" rx="14" fill={accent} fillOpacity=".2" />
            <path d="M70 54 h70 M70 66 h44 M156 106 h70 M156 118 h40" opacity=".6" />
            <circle cx="62" cy="148" r="4" />
            <circle cx="76" cy="148" r="4" opacity=".6" />
            <circle cx="90" cy="148" r="4" opacity=".3" />
          </>
        )}
      </g>
    </svg>
  );
}
