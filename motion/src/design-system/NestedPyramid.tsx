import React from "react";
import { RuleLabel } from "../components/Lines";
import { Pyramid } from "../components/Pyramid";
import { Stage } from "../components/Stage";
import { type Mode } from "../theme";

// Design-system sample, after the King, Warrior, Magician, Lover diagram:
// a smaller pyramid (a stage) nested inside a larger one (the stage it grows into).
export type NestedPyramidProps = {
  mode: Mode;
  outer: string;
  inner: string;
};

const FX = 1180;
const FY = 900;
const H = 620;

export const NestedPyramid: React.FC<NestedPyramidProps> = ({ mode, outer, inner }) => (
  <Stage mode={mode}>
    <Pyramid fx={FX} fy={FY} h={H} start={0} />
    <RuleLabel x={FX - 0.8 * H} y={FY - 0.878 * H} toX={FX - 0.06 * H} start={55}>
      {outer}
    </RuleLabel>
    <Pyramid fx={FX - 0.027 * H} fy={FY - 0.233 * H} h={0.49 * H} start={85} shade="deep" signal="side" />
    <RuleLabel x={FX - 1.13 * H} y={FY - 0.5 * H} toX={FX - 0.15 * H} start={140}>
      {inner}
    </RuleLabel>
  </Stage>
);
