import { loadFont as loadInconsolata } from "@remotion/google-fonts/Inconsolata";
import { loadFont as loadSourceSans } from "@remotion/google-fonts/SourceSans3";

// Marcelo's design system: "a monospace field notebook printed on off-white
// paper, with one orange pencil". Source of truth:
// .claude/skills/marcelo-brand/references/design.md. Change it there first.

const { fontFamily: sans } = loadSourceSans("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

const { fontFamily: mono } = loadInconsolata("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

export const colors = {
  background: "#F5F5F5",
  text: "#292929",
  accent: "#EE7C2F", // the one signal colour
  muted: "#474747",
  border: "#D6D6D6",
  card: "#EBEBEB",
  deep: "#9E9E9E", // shadowed face of a form
  white: "#FFFFFF",
} as const;

// White is the everyday mode; black and accent are for weight.
export type Mode = "light" | "dark" | "accent";

export type Palette = {
  bg: string;
  text: string;
  muted: string;
  line: string; // edges of forms
  rule: string; // hairlines, dotted leaders
  face: { light: string; mid: string; deep: string };
  signal: string; // the one element that carries the idea
};

export const palettes: Record<Mode, Palette> = {
  light: {
    bg: colors.background,
    text: colors.text,
    muted: colors.muted,
    line: colors.text,
    rule: colors.border,
    face: { light: colors.background, mid: colors.border, deep: colors.deep },
    signal: colors.accent,
  },
  dark: {
    bg: colors.text,
    text: colors.background,
    muted: "#B8B8B8",
    line: colors.background,
    rule: colors.muted,
    face: { light: colors.text, mid: colors.muted, deep: "#6B6B6B" },
    signal: colors.accent,
  },
  // On orange, everything is white and nothing else is orange.
  accent: {
    bg: colors.accent,
    text: colors.white,
    muted: "rgba(255, 255, 255, 0.75)",
    line: colors.white,
    rule: "rgba(255, 255, 255, 0.5)",
    face: {
      light: colors.accent,
      mid: "rgba(255, 255, 255, 0.22)",
      deep: "rgba(255, 255, 255, 0.42)",
    },
    signal: colors.white,
  },
};

export const type = {
  sans, // body and concept labels
  mono, // headings, numbers, metadata
  labelSize: 44,
  headingSize: 56,
  numeralOpacity: 0.7,
} as const;

export const stroke = {
  line: 3, // edges of forms
  rule: 2, // hairlines and leaders
} as const;
