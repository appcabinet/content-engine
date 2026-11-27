import React from "react";
import { useCurrentFrame } from "remotion";
import { stroke } from "../theme";
import { Line } from "./Lines";
import { progress, usePalette } from "./Stage";

// A pyramid in a flat axonometric view, as in the King, Warrior, Magician, Lover
// diagram: a light front face, a shaded side face, no perspective.
// Anchored at its front-bottom corner (fx, fy), `h` tall.

type Point = { x: number; y: number };

export const pyramidPoints = (fx: number, fy: number, h: number) => ({
  apex: { x: fx - 0.027 * h, y: fy - h },
  left: { x: fx - 0.676 * h, y: fy - 0.316 * h },
  front: { x: fx, y: fy },
  right: { x: fx + 0.684 * h, y: fy - 0.333 * h },
});

const poly = (...pts: Point[]) => pts.map((p) => `${p.x},${p.y}`).join(" ");

export const Pyramid: React.FC<{
  fx: number;
  fy: number;
  h: number;
  start: number;
  shade?: "mid" | "deep"; // how dark the side face is
  signal?: "front" | "side"; // which face carries the idea, in orange
}> = ({ fx, fy, h, start, shade = "mid", signal }) => {
  const frame = useCurrentFrame();
  const palette = usePalette();
  const { apex, left, front, right } = pyramidPoints(fx, fy, h);
  const fill = progress(frame, start + 30, 30);
  const edge = (from: Point, to: Point, delay: number) => (
    <Line x1={from.x} y1={from.y} x2={to.x} y2={to.y} start={start + delay} duration={30} width={stroke.line} />
  );

  return (
    <>
      {/* Faces fill flat after their edges are drawn */}
      <polygon
        points={poly(apex, left, front)}
        fill={signal === "front" ? palette.signal : palette.face.light}
        opacity={fill}
      />
      <polygon
        points={poly(apex, front, right)}
        fill={signal === "side" ? palette.signal : palette.face[shade]}
        opacity={fill}
      />
      {edge(apex, left, 0)}
      {edge(apex, front, 4)}
      {edge(apex, right, 8)}
      {edge(left, front, 14)}
      {edge(front, right, 18)}
    </>
  );
};
