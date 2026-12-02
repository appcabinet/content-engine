import React from "react";
import { useCurrentFrame } from "remotion";
import { Cube } from "../components/Cube";
import { Figure } from "../components/Figure";
import { progress, Stage, usePalette } from "../components/Stage";
import { Label } from "../components/Text";
import { stroke } from "../theme";

// Inputs in, outputs out. The creator, the one orange thing on screen, rides a
// belt into a plain box. What comes out the other side is a steady line of
// identical grey creatives. The orange never comes back out.

const BOX = { x1: 760, x2: 1160, top: 380, bottom: 760, dx: 90, dy: -70 };
const BELT_Y = 735;
const BELT_H = 30;
const WALK = 90;
const WALK_SPEED = 3;
const OUT = 280;
const OUT_SPEED = 5;
const PITCH = 130;
const FIG_H = 200;

const Box: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = usePalette();
  const { x1, x2, top, bottom, dx, dy } = BOX;
  const draw = progress(frame, 0, 45);
  const fill = progress(frame, 35, 30);
  const faces = [
    {
      pts: `${x1},${top} ${x2},${top} ${x2 + dx},${top + dy} ${x1 + dx},${top + dy}`,
      face: palette.face.mid,
    },
    {
      pts: `${x2},${top} ${x2 + dx},${top + dy} ${x2 + dx},${bottom + dy} ${x2},${bottom}`,
      face: palette.face.deep,
    },
    {
      pts: `${x1},${top} ${x2},${top} ${x2},${bottom} ${x1},${bottom}`,
      face: palette.face.light,
    },
  ];
  return (
    <>
      {faces.map(({ pts, face }) => (
        <g key={pts}>
          <polygon points={pts} fill={face} opacity={fill} />
          <polygon
            points={pts}
            fill="none"
            stroke={palette.line}
            strokeWidth={stroke.line}
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - draw}
          />
        </g>
      ))}
    </>
  );
};

const Belt: React.FC<{
  x1: number;
  x2: number;
  start: number;
  speed: number;
  from: number;
}> = ({ x1, x2, start, speed, from }) => {
  const frame = useCurrentFrame();
  const palette = usePalette();
  const draw = progress(frame, start, 30);
  return (
    <>
      <rect
        x={x1}
        y={BELT_Y}
        width={x2 - x1}
        height={BELT_H}
        rx={BELT_H / 2}
        fill={palette.bg}
        stroke={palette.line}
        strokeWidth={stroke.line}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - draw}
      />
      <line
        x1={x1 + 24}
        y1={BELT_Y + BELT_H / 2}
        x2={x2 - 24}
        y2={BELT_Y + BELT_H / 2}
        stroke={palette.muted}
        strokeWidth={stroke.rule}
        strokeDasharray="1 15"
        strokeDashoffset={-Math.max(0, frame - from) * speed}
        strokeLinecap="round"
        opacity={progress(frame, start + 20, 20)}
      />
    </>
  );
};

export const TheMachine: React.FC = () => {
  const frame = useCurrentFrame();
  const figX = 300 + Math.max(0, frame - WALK) * WALK_SPEED;
  const headTop = BELT_Y - FIG_H * 1.04;

  return (
    <Stage mode="light">
      <g transform="translate(0, -80)">
        <defs>
          {/* What goes in disappears behind the front face; what comes out appears at its far edge */}
          <clipPath id="in">
            <rect x={0} y={0} width={BOX.x1} height={1080} />
          </clipPath>
          <clipPath id="out">
            <rect x={BOX.x2 + BOX.dx} y={0} width={1920} height={1080} />
          </clipPath>
        </defs>
        <Box />
        <Belt x1={160} x2={BOX.x1} start={30} speed={WALK_SPEED} from={WALK} />
        <Belt
          x1={BOX.x2 + BOX.dx}
          x2={1780}
          start={50}
          speed={OUT_SPEED}
          from={OUT}
        />
        <g clipPath="url(#in)">
          <Figure
            x={figX}
            y={BELT_Y + 2}
            h={FIG_H}
            draw={progress(frame, 30, 30)}
            fill={progress(frame, 55, 25)}
            signal={1}
          />
        </g>
        <g clipPath="url(#out)">
          {Array.from({ length: 20 }, (_, i) => {
            const x = 1190 + OUT_SPEED * (frame - OUT) - PITCH * i;
            if (x < 1190) return null;
            return <Cube key={i} x={x} y={BELT_Y + 14} s={42} />;
          })}
        </g>
        <Label x={figX} y={headTop - 50} start={75} out={[200, 25]}>
          creator
        </Label>
        <Label x={1480} y={850} start={340}>
          creatives
        </Label>
      </g>
    </Stage>
  );
};
