import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Dot, Label, Line, progress, Ring, Stage } from "./legacy/primitives";
import { theme } from "./legacy/theme";

// "The boy is dead and the man is born." The boy walks the line to a
// threshold and disappears there; on the far side, the man appears.

const Y = 540;
const THRESHOLD = 960;
const DIE_AT = 150;

const Boy: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [70, DIE_AT], [420, THRESHOLD - 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const r = 26 * progress(frame, 40, 20) * (1 - progress(frame, DIE_AT, 24));
  const labelOpacity = progress(frame, 50, 20) * (1 - progress(frame, 110, 25));
  return (
    <>
      <circle cx={x} cy={Y} r={r} fill={theme.orange} />
      <text
        x={x}
        y={Y + 75}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={theme.fontFamily}
        fontWeight={theme.fontWeight}
        fontSize={theme.labelSize}
        fill={theme.onyx}
        opacity={labelOpacity}
      >
        Boy
      </text>
    </>
  );
};

// A single quiet ripple where the boy dies.
const Death: React.FC = () => {
  const frame = useCurrentFrame();
  const p = progress(frame, DIE_AT + 8, 50);
  if (p <= 0) return null;
  return (
    <circle
      cx={THRESHOLD - 30}
      cy={Y}
      r={26 + p * 120}
      fill="none"
      stroke={theme.navy}
      strokeWidth={2}
      opacity={0.5 * (1 - p)}
    />
  );
};

export const BoyDiesManBorn: React.FC = () => (
  <Stage>
    <Line x1={240} y1={Y} x2={1680} y2={Y} start={0} duration={45} color={theme.navyFaint} width={3} />
    <Line x1={THRESHOLD} y1={400} x2={THRESHOLD} y2={680} start={15} duration={30} />
    <Boy />
    <Death />
    <Dot cx={1400} cy={Y} r={62} start={200} duration={35} />
    <Ring cx={1400} cy={Y} r={82} start={212} duration={45} />
    <Label x={1400} y={Y + 140} start={235}>
      Man
    </Label>
  </Stage>
);
