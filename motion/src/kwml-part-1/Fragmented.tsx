import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Label, progress, Ring, Stage } from "./legacy/primitives";
import { theme } from "./legacy/theme";

// "He is fragmented. Various parts of his personality are split off from each
// other." A whole circle (the man's structure) breaks into arcs that drift apart.

const CX = 960;
const CY = 540;
const R = 230;
const PIECES = 7;
const SPLIT_AT = 70;

const polar = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) };
};

// Irregular cut points so it breaks like something real, not like a pie chart.
const cuts = Array.from(
  { length: PIECES },
  (_, i) => (i * 360) / PIECES + (random(`cut-${i}`) - 0.5) * 24,
);

const Arcs: React.FC = () => {
  const frame = useCurrentFrame();
  const split = progress(frame, SPLIT_AT, 80);
  if (frame < SPLIT_AT) return null;

  return (
    <>
      {cuts.map((from, i) => {
        const to = i === PIECES - 1 ? cuts[0] + 360 : cuts[i + 1];
        const gap = split * 5;
        const a0 = from + gap;
        const a1 = to - gap;
        const mid = (a0 + a1) / 2;
        const p0 = polar(a0, R);
        const p1 = polar(a1, R);
        const m = polar(mid, R);
        // Uneven drift, sideways slip and twist: pieces leading separate lives.
        const drift = split * (30 + random(`drift-${i}`) * 210);
        const slip = split * (random(`slip-${i}`) - 0.5) * 140;
        const dir = ((mid - 90) * Math.PI) / 180;
        const dx = Math.cos(dir) * drift - Math.sin(dir) * slip;
        const dy = Math.sin(dir) * drift + Math.cos(dir) * slip;
        const rot = split * (random(`rot-${i}`) - 0.5) * 110;
        return (
          <path
            key={i}
            d={`M ${p0.x} ${p0.y} A ${R} ${R} 0 0 1 ${p1.x} ${p1.y}`}
            fill="none"
            stroke={theme.navy}
            strokeWidth={theme.stroke}
            strokeLinecap="round"
            transform={`translate(${dx} ${dy}) rotate(${rot} ${m.x} ${m.y})`}
          />
        );
      })}
    </>
  );
};

const WholeRing: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= SPLIT_AT) return null;
  return <Ring cx={CX} cy={CY} r={R} start={0} duration={50} />;
};

export const Fragmented: React.FC = () => (
  <Stage>
    <WholeRing />
    <Arcs />
    <Label x={CX} y={CY} start={SPLIT_AT + 50}>
      Fragmented
    </Label>
  </Stage>
);
