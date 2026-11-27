import React from "react";
import { useCurrentFrame } from "remotion";
import { type } from "../theme";
import { progress, usePalette } from "./Stage";

type TextProps = {
  x: number;
  y: number;
  start: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  out?: [number, number];
};

const FadeText: React.FC<
  TextProps & {
    family: string;
    weight: number;
    fill: string;
    opacity?: number;
    numeric?: boolean;
  }
> = ({ x, y, start, children, anchor = "middle", size, out, family, weight, fill, opacity = 1, numeric }) => {
  const frame = useCurrentFrame();
  const inP = progress(frame, start, 20);
  const outP = out ? progress(frame, out[0], out[1]) : 0;
  return (
    <text
      x={x}
      y={y + (1 - inP) * 8}
      textAnchor={anchor}
      dominantBaseline="central"
      fontFamily={family}
      fontWeight={weight}
      fontSize={size}
      fill={fill}
      opacity={inP * (1 - outP) * opacity}
      style={numeric ? { fontVariantNumeric: "tabular-nums" } : undefined}
    >
      {children}
    </text>
  );
};

// A concept, named in one to three words. Source Sans 3.
export const Label: React.FC<TextProps & { muted?: boolean }> = ({ muted, size = type.labelSize, ...props }) => {
  const palette = usePalette();
  return <FadeText {...props} size={size} family={type.sans} weight={400} fill={muted ? palette.muted : palette.text} />;
};

// A title. Inconsolata semibold.
export const Heading: React.FC<TextProps> = ({ size = type.headingSize, ...props }) => {
  const palette = usePalette();
  return <FadeText {...props} size={size} family={type.mono} weight={600} fill={palette.text} />;
};

// Dates, durations, counts. Inconsolata, tabular, muted at ~70%.
export const Numeral: React.FC<TextProps> = ({ size = type.labelSize, ...props }) => {
  const palette = usePalette();
  return (
    <FadeText
      {...props}
      size={size}
      family={type.mono}
      weight={400}
      fill={palette.muted}
      opacity={type.numeralOpacity}
      numeric
    />
  );
};
