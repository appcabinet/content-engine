import React from "react";
import { Dot, Label, Line, Stage } from "./legacy/primitives";
import { theme } from "./legacy/theme";

// The four archetypes in every man: each boy psychology matures into a man
// psychology. Small boy dots on the left, fuller man dots on the right.

const rows: [string, string][] = [
  ["Divine child", "King"],
  ["Hero", "Warrior"],
  ["Precocious child", "Magician"],
  ["Oedipal child", "Lover"],
];

const ROW_Y = [370, 510, 650, 790];

export const FourArchetypes: React.FC = () => (
  <Stage>
    <Label x={620} y={210} start={0} color={theme.onyxMuted}>
      Boy
    </Label>
    <Label x={1300} y={210} start={0} color={theme.onyxMuted}>
      Man
    </Label>
    {rows.map(([boy, man], i) => {
      const y = ROW_Y[i];
      const s = 25 + i * 50;
      return (
        <React.Fragment key={man}>
          <Label x={765} y={y} start={s} anchor="end">
            {boy}
          </Label>
          <Dot cx={805} cy={y} r={12} start={s} />
          <Line x1={845} y1={y} x2={1075} y2={y} start={s + 15} duration={25} color={theme.navyFaint} width={3} arrow />
          <Dot cx={1120} cy={y} r={22} start={s + 35} />
          <Label x={1170} y={y} start={s + 40} anchor="start">
            {man}
          </Label>
        </React.Fragment>
      );
    })}
  </Stage>
);
