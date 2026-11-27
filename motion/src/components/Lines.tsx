import React from "react";
import { useCurrentFrame } from "remotion";
import { stroke, type } from "../theme";
import { progress, usePalette } from "./Stage";
import { Label } from "./Text";

// A straight line drawn on like a pencil stroke, from (x1, y1) to (x2, y2).
export const Line: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  start: number;
  duration?: number;
  color?: string;
  width?: number;
}> = ({ x1, y1, x2, y2, start, duration = 30, color, width = stroke.line }) => {
  const frame = useCurrentFrame();
  const palette = usePalette();
  const p = progress(frame, start, duration);
  if (p <= 0) return null;
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x1 + (x2 - x1) * p}
      y2={y1 + (y2 - y1) * p}
      stroke={color ?? palette.line}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
};

// A dotted line joining a name to its value, as on the website index.
export const DottedLeader: React.FC<{
  x1: number;
  x2: number;
  y: number;
  start: number;
  duration?: number;
}> = ({ x1, x2, y, start, duration = 30 }) => {
  const frame = useCurrentFrame();
  const palette = usePalette();
  const p = progress(frame, start, duration);
  if (p <= 0) return null;
  return (
    <line
      x1={x1}
      y1={y}
      x2={x1 + (x2 - x1) * p}
      y2={y}
      stroke={palette.muted}
      strokeWidth={stroke.rule}
      strokeDasharray="1 7"
      strokeLinecap="round"
    />
  );
};

// A label sitting on a hairline rule that runs to the part it names,
// like a textbook diagram. The rule draws first, then the label appears.
export const RuleLabel: React.FC<{
  x: number; // where the label and rule start
  y: number; // the rule's height
  toX: number; // where the rule ends, at the shape
  start: number;
  children: React.ReactNode;
  size?: number;
}> = ({ x, y, toX, start, children, size = type.labelSize }) => {
  const palette = usePalette();
  return (
    <>
      <Line x1={x} y1={y} x2={toX} y2={y} start={start} duration={30} color={palette.text} width={stroke.rule} />
      <Label x={x} y={y - size * 0.6} start={start + 12} anchor="start" size={size}>
        {children}
      </Label>
    </>
  );
};
