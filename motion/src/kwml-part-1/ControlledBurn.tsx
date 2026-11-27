import React from "react";
import { interpolateColors, random, useCurrentFrame } from "remotion";
import { Label, progress, Stage } from "./legacy/primitives";
import { theme } from "./legacy/theme";

// Ego death as a controlled burn: "you don't wanna burn too much of the forest."
// A row of trees; the middle burns away, the rest stands, and new growth returns.

const BASE = 820;
const COUNT = 31;
const X0 = 360;
const STEP = 40;
const BURN_FROM = 11;
const BURN_TO = 19;
const CENTER = 15;
const BURN_AT = 100;
const REGROW_AT = 230;

const trees = Array.from({ length: COUNT }, (_, i) => ({
  x: X0 + i * STEP,
  h: 150 + random(`tree-${i}`) * 200,
  burns: i >= BURN_FROM && i <= BURN_TO,
  delay: Math.abs(i - CENTER),
}));

const Forest: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {trees.map((t, i) => {
        const grow = progress(frame, 5 + i * 1.5, 40);
        const burnStart = BURN_AT + t.delay * 7;
        const ignite = t.burns ? progress(frame, burnStart, 15) : 0;
        const ash = t.burns ? progress(frame, burnStart + 25, 30) : 0;
        const h = t.h * grow * (1 - ash);
        const regrow = t.burns ? progress(frame, REGROW_AT + t.delay * 5, 50) : 0;
        return (
          <React.Fragment key={i}>
            {h > 0.5 ? (
              <line
                x1={t.x}
                y1={BASE}
                x2={t.x}
                y2={BASE - h}
                stroke={interpolateColors(ignite, [0, 1], [theme.navy, theme.orange])}
                strokeWidth={theme.stroke}
                strokeLinecap="round"
              />
            ) : null}
            {regrow > 0 ? (
              <line
                x1={t.x}
                y1={BASE}
                x2={t.x}
                y2={BASE - t.h * 0.5 * regrow}
                stroke={theme.navy}
                strokeWidth={theme.stroke}
                strokeLinecap="round"
              />
            ) : null}
          </React.Fragment>
        );
      })}
    </>
  );
};

export const ControlledBurn: React.FC = () => (
  <Stage>
    <Forest />
    <Label x={960} y={240} start={50}>
      Ego death
    </Label>
  </Stage>
);
