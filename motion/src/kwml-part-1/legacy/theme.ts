import { loadFont } from "@remotion/google-fonts/Barlow";

// LEGACY: the original Part 1 style (navy / Tibetan orange / floral white / onyx).
// Frozen so Part 1 renders as delivered. New work uses src/theme.ts.

const { fontFamily } = loadFont("normal", {
  weights: ["500"],
  subsets: ["latin"],
});

export const theme = {
  floral: "#FFF9EC", // background
  orange: "#FF851B", // the living thing: core, soul, energy
  onyx: "#0B0A0A", // all text: a slightly off black
  navy: "#0A2342", // structure: lines, boundaries, arrows
  orangeTint: "rgba(255, 133, 27, 0.12)",
  navyFaint: "rgba(10, 35, 66, 0.25)",
  onyxMuted: "rgba(11, 10, 10, 0.5)", // secondary labels, e.g. column headers
  fontFamily,
  fontWeight: 500,
  labelSize: 44,
  stroke: 4,
} as const;
