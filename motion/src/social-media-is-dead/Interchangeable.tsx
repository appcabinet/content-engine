import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Figure } from "../components/Figure";
import { RuleLabel } from "../components/Lines";
import { progress, Stage } from "../components/Stage";
import { Numeral } from "../components/Text";

// The creator as an interchangeable part. Rows of identical creators are stamped
// out like parts off a press while the count climbs. One turns orange, is pulled
// from the line, and an identical grey one takes its place. Nothing else changes.

const COLS = 12;
const ROWS = 5;
const X0 = 520;
const DX = 110;
const Y0 = 330;
const DY = 150;
const H = 110;
const CHOSEN = { row: 2, col: 0 };

const STAMP = 12; // frames between rows
const SIGNAL = 150;
const REMOVE = 240;
const REPLACE = 290;

export const Interchangeable: React.FC = () => {
  const frame = useCurrentFrame();
  const count = Math.round(
    interpolate(progress(frame, 10, 110), [0, 1], [0, 341000]),
  );
  const chosenX = X0 + CHOSEN.col * DX;
  const chosenY = Y0 + CHOSEN.row * DY;
  const headY = chosenY - H * 0.58 - H * 0.06 - H * 0.2;

  return (
    <Stage mode="dark">
      {Array.from({ length: ROWS }, (_, row) =>
        Array.from({ length: COLS }, (_, col) => {
          const start = 10 + row * STAMP;
          const isChosen = row === CHOSEN.row && col === CHOSEN.col;
          return (
            <Figure
              key={`${row}-${col}`}
              x={X0 + col * DX}
              y={Y0 + row * DY}
              h={H}
              draw={progress(frame, start, 14)}
              fill={progress(frame, start + 10, 14)}
              signal={isChosen ? progress(frame, SIGNAL, 20) : 0}
              opacity={isChosen ? 1 - progress(frame, REMOVE, 25) : 1}
            />
          );
        }),
      )}
      {/* The replacement: identical to every other */}
      <Figure
        x={chosenX}
        y={chosenY}
        h={H}
        draw={progress(frame, REPLACE, 14)}
        fill={progress(frame, REPLACE + 10, 14)}
      />
      <Numeral x={150} y={190} start={10} anchor="start" size={64}>
        {count.toLocaleString("en-US")}
      </Numeral>
      <RuleLabel x={150} y={headY} toX={chosenX - H * 0.32} start={SIGNAL + 15}>
        creator
      </RuleLabel>
    </Stage>
  );
};
