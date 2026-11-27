import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { theme } from "./theme";

// Calm ease-out: no bounce, no overshoot.
export const ease = Easing.bezier(0.16, 1, 0.3, 1);

export const progress = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

// Floral white background with a full-frame 1920x1080 SVG on top.
// Anything that isn't SVG (e.g. a portrait) goes in `html`.
export const Stage: React.FC<{
  children?: React.ReactNode;
  html?: React.ReactNode;
}> = ({ children, html }) => (
  <AbsoluteFill style={{ backgroundColor: theme.floral }}>
    {html}
    <svg
      viewBox="0 0 1920 1080"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, overflow: "visible" }}
    >
      {children}
    </svg>
  </AbsoluteFill>
);

// A word or two that names a concept. Fades in with a slight rise.
export const Label: React.FC<{
  x: number;
  y: number;
  start: number;
  children: React.ReactNode;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  out?: [number, number];
}> = ({
  x,
  y,
  start,
  children,
  size = theme.labelSize,
  color = theme.onyx,
  anchor = "middle",
  out,
}) => {
  const frame = useCurrentFrame();
  const inP = progress(frame, start, 20);
  const outP = out ? progress(frame, out[0], out[1]) : 0;
  return (
    <text
      x={x}
      y={y + (1 - inP) * 10}
      textAnchor={anchor}
      dominantBaseline="central"
      fontFamily={theme.fontFamily}
      fontWeight={theme.fontWeight}
      fontSize={size}
      fill={color}
      opacity={inP * (1 - outP)}
    >
      {children}
    </text>
  );
};

// A filled circle that grows from its centre.
export const Dot: React.FC<{
  cx: number;
  cy: number;
  r: number;
  start: number;
  duration?: number;
  color?: string;
}> = ({ cx, cy, r, start, duration = 25, color = theme.orange }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, start, duration);
  return <circle cx={cx} cy={cy} r={r * p} fill={color} />;
};

// A circle outline drawn on like a brush stroke, starting at the top.
export const Ring: React.FC<{
  cx: number;
  cy: number;
  r: number;
  start: number;
  duration?: number;
  color?: string;
  width?: number;
  fill?: string;
}> = ({
  cx,
  cy,
  r,
  start,
  duration = 40,
  color = theme.navy,
  width = theme.stroke,
  fill = "none",
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, start, duration);
  const c = 2 * Math.PI * r;
  return (
    <>
      {fill !== "none" ? (
        <circle cx={cx} cy={cy} r={r} fill={fill} opacity={p} />
      ) : null}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - p)}
        opacity={p > 0 ? 1 : 0}
        transform={`rotate(-90 ${cx} ${cy})`}
      />
    </>
  );
};

// A straight line drawn from (x1, y1) to (x2, y2), optionally ending in an arrow.
export const Line: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  start: number;
  duration?: number;
  color?: string;
  width?: number;
  arrow?: boolean;
}> = ({
  x1,
  y1,
  x2,
  y2,
  start,
  duration = 30,
  color = theme.navy,
  width = theme.stroke,
  arrow = false,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, start, duration);
  const len = Math.hypot(x2 - x1, y2 - y1);
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const head = 16;
  return (
    <>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
        opacity={p > 0 ? 1 : 0}
      />
      {arrow ? (
        <path
          d={`M ${-head} ${-head * 0.7} L 0 0 L ${-head} ${head * 0.7}`}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={`translate(${x2} ${y2}) rotate(${angle})`}
          opacity={progress(frame, start + duration * 0.7, 10)}
        />
      ) : null}
    </>
  );
};
