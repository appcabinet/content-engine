import React from "react";
import { Dot, Label, Line, Ring, Stage } from "./primitives";
import { theme } from "./theme";

// Moore & Gillette's triangle: the archetype in its fullness at the top, its
// bipolar shadow (active and passive) at the two corners below.
export type ShadowTriangleProps = {
  fullness: string;
  active: string;
  passive: string;
};

const APEX = { x: 960, y: 290 };
const LEFT = { x: 590, y: 790 };
const RIGHT = { x: 1330, y: 790 };

export const ShadowTriangle: React.FC<ShadowTriangleProps> = ({
  fullness,
  active,
  passive,
}) => (
  <Stage>
    <Line x1={LEFT.x} y1={LEFT.y} x2={RIGHT.x} y2={RIGHT.y} start={100} duration={35} color={theme.navyFaint} width={3} />
    <Line x1={APEX.x} y1={APEX.y} x2={LEFT.x} y2={LEFT.y} start={25} duration={40} />
    <Line x1={APEX.x} y1={APEX.y} x2={RIGHT.x} y2={RIGHT.y} start={25} duration={40} />
    <Dot cx={APEX.x} cy={APEX.y} r={24} start={0} />
    <Label x={APEX.x} y={APEX.y - 75} start={12} size={52}>
      {fullness}
    </Label>
    <Ring cx={LEFT.x} cy={LEFT.y} r={16} start={62} duration={25} fill={theme.floral} />
    <Label x={LEFT.x} y={LEFT.y + 70} start={72}>
      {active}
    </Label>
    <Ring cx={RIGHT.x} cy={RIGHT.y} r={16} start={78} duration={25} fill={theme.floral} />
    <Label x={RIGHT.x} y={RIGHT.y + 70} start={88}>
      {passive}
    </Label>
  </Stage>
);
