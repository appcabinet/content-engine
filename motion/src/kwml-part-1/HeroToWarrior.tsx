import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Dot, Label, progress, Ring, Stage } from "./legacy/primitives";
import { theme } from "./legacy/theme";

// "The hero doesn't understand his limitations, whereas the warrior does."
// The hero's energy ripples out without end. A limit draws around it, the
// same energy is now contained, and the hero becomes the warrior.

const CX = 960;
const CY = 540;
const CORE = 92;
const LIMIT = 262;
const LIMIT_AT = 150;

const Ripples: React.FC = () => {
  const frame = useCurrentFrame();
  const limit = progress(frame, LIMIT_AT, 50);
  const spawns = Array.from({ length: 11 }, (_, i) => 20 + i * 28);

  return (
    <>
      {spawns.map((s) => {
        const t = frame - s;
        if (t < 0) return null;
        const bounded = s >= LIMIT_AT + 10;
        const life = bounded ? 75 : 140;
        const p = interpolate(t, [0, life], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.quad),
        });
        const r = interpolate(p, [0, 1], [CORE, bounded ? LIMIT - 6 : 1100]);
        const fade = interpolate(p, [0, 1], [0.7, 0]);
        // Unbounded ripples dissolve once the limit is drawn.
        const opacity = bounded ? fade : fade * (1 - limit);
        return (
          <circle
            key={s}
            cx={CX}
            cy={CY}
            r={r}
            fill="none"
            stroke={theme.orange}
            strokeWidth={3}
            opacity={opacity}
          />
        );
      })}
    </>
  );
};

export const HeroToWarrior: React.FC = () => (
  <Stage>
    <Ripples />
    <Dot cx={CX} cy={CY} r={CORE} start={0} />
    <Ring cx={CX} cy={CY} r={LIMIT} start={LIMIT_AT} duration={50} />
    <Label x={CX} y={CY} start={12} color={theme.floral} out={[195, 18]}>
      Hero
    </Label>
    <Label x={CX} y={CY} start={210} color={theme.floral}>
      Warrior
    </Label>
  </Stage>
);
