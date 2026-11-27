import React from "react";
import { interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { Dot, Label, progress, Stage } from "./primitives";
import { theme } from "./theme";

// Something that looks big and solid opens up to show what is really at its
// centre. "Patriarchy" turns out to be fear; the man turns out to be a
// wounded boy.
export type ShellRevealProps = {
  outer: string;
  inner: string;
};

const CX = 960;
const CY = 540;
const R = 340;
const OPEN_AT = 95;

const OuterLabel: React.FC<{ children: string }> = ({ children }) => {
  const frame = useCurrentFrame();
  const open = progress(frame, OPEN_AT, 45);
  return (
    <text
      x={CX}
      y={interpolate(open, [0, 1], [CY, CY - R + 70])}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={theme.fontFamily}
      fontWeight={theme.fontWeight}
      fontSize={interpolate(open, [0, 1], [72, theme.labelSize])}
      fill={interpolateColors(open, [0, 1], [theme.floral, theme.onyx])}
      opacity={progress(frame, 22, 25)}
    >
      {children}
    </text>
  );
};

const Shell: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = progress(frame, 0, 35);
  const open = progress(frame, OPEN_AT, 45);
  return (
    <>
      {/* The hollow shell left behind once it opens */}
      <circle
        cx={CX}
        cy={CY}
        r={R}
        fill={theme.orangeTint}
        stroke={theme.navy}
        strokeWidth={theme.stroke}
        opacity={open}
      />
      {/* The solid front it presents to the world */}
      <circle cx={CX} cy={CY} r={R * grow} fill={theme.navy} opacity={1 - open} />
    </>
  );
};

export const ShellReveal: React.FC<ShellRevealProps> = ({ outer, inner }) => (
  <Stage>
    <Shell />
    <OuterLabel>{outer}</OuterLabel>
    <Dot cx={CX} cy={CY} r={56} start={OPEN_AT + 30} duration={30} />
    <Label x={CX} y={CY + 110} start={OPEN_AT + 50}>
      {inner}
    </Label>
  </Stage>
);
