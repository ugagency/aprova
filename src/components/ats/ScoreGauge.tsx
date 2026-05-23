"use client";

import { scoreColor, scoreLabel } from "@/lib/score-utils";

const SIZE = 220;
const STROKE = 16;
const RADIUS = 80;
const CX = SIZE / 2;
const CY = 110;

function describeArc(score: number): string {
  const safe = Math.max(0, Math.min(100, score));
  const angle = 180 - (safe / 100) * 180;
  const radians = (angle * Math.PI) / 180;
  const x = CX + RADIUS * Math.cos(radians);
  const y = CY - RADIUS * Math.sin(radians);
  const largeArc = safe > 50 ? 1 : 0;
  return `M ${CX - RADIUS} ${CY} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${x.toFixed(2)} ${y.toFixed(2)}`;
}

export function ScoreGauge({ score }: { score: number | null | undefined }) {
  const safe = Math.max(0, Math.min(100, Math.round(score ?? 0)));
  const stroke = scoreColor(safe);

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${SIZE} ${CY + STROKE}`}
        className="w-48"
        aria-label={`Score ATS ${safe}/100`}
      >
        <path
          d={describeArc(100)}
          fill="none"
          stroke="currentColor"
          strokeWidth={STROKE}
          strokeLinecap="round"
          className="text-muted"
        />
        {safe > 0 && (
          <path
            d={describeArc(safe)}
            fill="none"
            stroke={stroke}
            strokeWidth={STROKE}
            strokeLinecap="round"
          />
        )}
        <text
          x={CX}
          y={CY - 8}
          textAnchor="middle"
          className="fill-foreground"
          fontSize="36"
          fontWeight="700"
        >
          {safe}
        </text>
        <text
          x={CX}
          y={CY + 16}
          textAnchor="middle"
          className="fill-muted-foreground"
          fontSize="12"
        >
          / 100
        </text>
      </svg>
      <p
        className="text-sm font-medium"
        style={{ color: stroke }}
      >
        {scoreLabel(safe)}
      </p>
    </div>
  );
}
