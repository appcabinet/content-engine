import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { type Mode, type Palette, palettes } from "../theme";

// Calm ease-out: no bounce, no overshoot.
export const ease = Easing.bezier(0.16, 1, 0.3, 1);

export const progress = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

const PaletteContext = createContext<Palette>(palettes.light);

// Every component reads its colours from the Stage's background mode.
export const usePalette = () => useContext(PaletteContext);

// Flat background in one of the three modes, with a full-frame 1920x1080 SVG.
// Anything that isn't SVG (e.g. a portrait) goes in `html`.
export const Stage: React.FC<{
  mode?: Mode;
  children?: React.ReactNode;
  html?: React.ReactNode;
}> = ({ mode = "light", children, html }) => {
  const palette = palettes[mode];
  return (
    <PaletteContext.Provider value={palette}>
      <AbsoluteFill style={{ backgroundColor: palette.bg }}>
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
    </PaletteContext.Provider>
  );
};
