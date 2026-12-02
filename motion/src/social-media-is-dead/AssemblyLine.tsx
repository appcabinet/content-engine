import React from "react";
import { useCurrentFrame } from "remotion";
import { Cube } from "../components/Cube";
import { Figure } from "../components/Figure";
import { RuleLabel } from "../components/Lines";
import { ease, Stage, usePalette } from "../components/Stage";
import { Label } from "../components/Text";
import { stroke } from "../theme";

// The creator as a factory worker. Creators stand along a conveyor, each adding
// a creative to the line. At the end, most creatives drop off; the odd one
// turns orange and runs on. That's the winning angle.
// One continuous shot: the line is already running at frame 0, and it loops
// every LOOP frames, so the clip can be repeated under the voice.

const WORKERS = [360, 600, 840, 1080, 1320];
const BELT = { x1: 160, x2: 1780, y: 760, h: 40 };
const GATE = 1480;
const SPEED = 5;
const PITCH = 160;
const CUBE = 50;
const CUBE_Y = BELT.y + 28; // sits down in the belt
// Every 15 slots the pattern repeats: each creator has made three creatives,
// and two of them were winners (from different creators)
const CYCLE = 15;
const WINNERS = [4, 11];
const isWinner = (i: number) => WINNERS.includes(i % CYCLE);
export const LOOP = (CYCLE * PITCH) / SPEED;
const LEAD = 2000; // where slot 0 is at frame 0, so the belt starts full

const clamp = (v: number) => Math.min(1, Math.max(0, v));

const Belt: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = usePalette();
  return (
    <>
      <rect
        x={BELT.x1}
        y={BELT.y}
        width={BELT.x2 - BELT.x1}
        height={BELT.h}
        rx={BELT.h / 2}
        fill={palette.bg}
        stroke={palette.line}
        strokeWidth={stroke.line}
      />
      {/* The dotted centre line shows the belt running */}
      <line
        x1={BELT.x1 + 30}
        y1={BELT.y + BELT.h / 2}
        x2={BELT.x2 - 30}
        y2={BELT.y + BELT.h / 2}
        stroke={palette.muted}
        strokeWidth={stroke.rule}
        strokeDasharray="1 15"
        strokeDashoffset={-frame * SPEED}
        strokeLinecap="round"
      />
    </>
  );
};

const Creatives: React.FC = () => {
  const frame = useCurrentFrame();
  const slots = Array.from({ length: 32 }, (_, i) => i);
  return (
    <>
      {slots.map((i) => {
        const x = LEAD + SPEED * frame - PITCH * i;
        const at = WORKERS[i % WORKERS.length];
        if (x < at) return null;
        // Each creative is drawn on as it leaves its creator
        const draw = clamp((x - at) / (SPEED * 12));
        const fill = clamp((x - at - SPEED * 8) / (SPEED * 12));
        const past = x - GATE;
        if (isWinner(i)) {
          return (
            <Cube
              key={i}
              x={x}
              y={CUBE_Y}
              s={CUBE}
              draw={draw}
              fill={fill}
              signal={ease(clamp(past / (SPEED * 15)))}
            />
          );
        }
        const fall = ease(clamp(past / (SPEED * 26)));
        if (fall >= 1) return null;
        return (
          <Cube
            key={i}
            x={past > 0 ? GATE + Math.min(past, 30) : x}
            y={CUBE_Y + fall * 220}
            s={CUBE}
            draw={draw}
            fill={fill}
            opacity={1 - fall}
          />
        );
      })}
    </>
  );
};

// The test: past this line, a creative either runs on or drops.
const Gate: React.FC = () => {
  const palette = usePalette();
  return (
    <line
      x1={GATE}
      y1={BELT.y - 110}
      x2={GATE}
      y2={BELT.y - 20}
      stroke={palette.rule}
      strokeWidth={stroke.rule}
    />
  );
};

// Labels are on screen from the first frame
const SHOWN = -60;

export const AssemblyLine: React.FC = () => (
  <Stage mode="light">
    <g transform="translate(0, -140)">
      {WORKERS.map((x) => (
        <Figure key={x} x={x} y={BELT.y + 30} h={170} />
      ))}
      <Belt />
      <Creatives />
      <Gate />
      <RuleLabel x={110} y={647} toX={318} start={SHOWN}>
        creators
      </RuleLabel>
      <Label x={960} y={880} start={SHOWN}>
        creatives
      </Label>
      <Label x={1660} y={620} start={SHOWN}>
        winning angle
      </Label>
    </g>
  </Stage>
);
