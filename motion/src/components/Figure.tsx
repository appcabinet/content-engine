import React from "react";
import { stroke } from "../theme";
import { usePalette } from "./Stage";

// A person reduced to geometry: a circle for the head over a trapezoid for the
// shoulders. Anchored at the bottom centre (x, y), `h` tall.
// `draw` (0–1) draws the outline on; `fill` (0–1) fills it flat.

export const Figure: React.FC<{
  x: number;
  y: number;
  h: number;
  draw?: number;
  fill?: number;
  opacity?: number;
  signal?: number; // 0–1, how far the figure has turned orange
}> = ({ x, y, h, draw = 1, fill = 1, opacity = 1, signal = 0 }) => {
  const palette = usePalette();
  const r = h * 0.2;
  const top = y - h * 0.58;
  const body = `${x - h * 0.42},${y} ${x - h * 0.26},${top} ${x + h * 0.26},${top} ${x + h * 0.42},${y}`;
  const headY = top - h * 0.06 - r;
  const edge = {
    stroke: palette.line,
    strokeWidth: stroke.line,
    strokeLinejoin: "round" as const,
    pathLength: 1,
    strokeDasharray: 1,
    strokeDashoffset: 1 - draw,
  };

  return (
    <g opacity={opacity}>
      <polygon points={body} fill={palette.face.mid} opacity={fill} />
      <circle cx={x} cy={headY} r={r} fill={palette.face.mid} opacity={fill} />
      <polygon points={body} fill={palette.signal} opacity={fill * signal} />
      <circle cx={x} cy={headY} r={r} fill={palette.signal} opacity={fill * signal} />
      <polygon points={body} fill="none" {...edge} />
      <circle cx={x} cy={headY} r={r} fill="none" {...edge} />
    </g>
  );
};
