import React from "react";
import { stroke } from "../theme";
import { usePalette } from "./Stage";

// A cube in a flat axonometric view: light top, mid left face, deep right face.
// Anchored at its front-bottom corner (x, y), edge length `s`.
// `draw` (0–1) draws the edges on like a pencil line; `fill` (0–1) fills the faces.

type Point = { x: number; y: number };
const poly = (...pts: Point[]) => pts.map((p) => `${p.x},${p.y}`).join(" ");

export const Cube: React.FC<{
  x: number;
  y: number;
  s: number;
  draw?: number;
  fill?: number;
  opacity?: number;
  signal?: number; // 0–1, how far the faces have turned orange
}> = ({ x, y, s, draw = 1, fill = 1, opacity = 1, signal = 0 }) => {
  const palette = usePalette();
  const a = s * 0.866;
  const b = s * 0.5;
  const F = { x, y };
  const L = { x: x - a, y: y - b };
  const R = { x: x + a, y: y - b };
  const Ft = { x, y: y - s };
  const Lt = { x: x - a, y: y - b - s };
  const Rt = { x: x + a, y: y - b - s };
  const Bt = { x, y: y - 2 * b - s };
  const edge = {
    fill: "none",
    stroke: palette.line,
    strokeWidth: stroke.line,
    strokeLinejoin: "round" as const,
    pathLength: 1,
    strokeDasharray: 1,
    strokeDashoffset: 1 - draw,
  };

  return (
    <g opacity={opacity}>
      {[
        { pts: [Lt, Ft, Rt, Bt], face: palette.face.light },
        { pts: [L, F, Ft, Lt], face: palette.face.mid },
        { pts: [F, R, Rt, Ft], face: palette.face.deep },
      ].map(({ pts, face }, i) => (
        <g key={i}>
          <polygon points={poly(...pts)} fill={face} opacity={fill} />
          <polygon points={poly(...pts)} fill={palette.signal} opacity={fill * signal} />
        </g>
      ))}
      <polygon points={poly(L, F, R, Rt, Bt, Lt)} {...edge} />
      <polyline points={poly(Lt, Ft, Rt)} {...edge} />
      <polyline points={poly(Ft, F)} {...edge} />
    </g>
  );
};
