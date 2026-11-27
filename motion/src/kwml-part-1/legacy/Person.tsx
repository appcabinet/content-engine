import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ease, Label, Ring, Stage } from "./primitives";
import { theme } from "./theme";

// A real person who stands for an idea: their portrait, their name, and at most
// one concept above them. Find the portrait with the image-search skill.
export type PersonProps = {
  src: string; // path inside public/
  name: string;
  concept?: string;
  shape: "circle" | "arch";
  focus?: string; // CSS object-position for the crop
};

export const Person: React.FC<PersonProps> = ({
  src,
  name,
  concept,
  shape,
  focus = "50% 30%",
}) => {
  const frame = useCurrentFrame();
  const circle = shape === "circle";
  // Circle: 470px portrait under the concept. Arch: tall full-length figure.
  const box = circle
    ? { left: 725, top: 250, width: 470, height: 470, radius: "50%" }
    : { left: 760, top: 70, width: 400, height: 835, radius: "200px 200px 0 0" };
  const nameY = circle ? 820 : 980;

  return (
    <Stage
      html={
        <div
          style={{
            position: "absolute",
            left: box.left,
            top: box.top,
            width: box.width,
            height: box.height,
            borderRadius: box.radius,
            overflow: "hidden",
            opacity: interpolate(frame, [0, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: ease,
            }),
            scale: interpolate(frame, [0, 45], [0.96, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: ease,
            }),
          }}
        >
          <Img
            src={staticFile(src)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: focus,
            }}
          />
        </div>
      }
    >
      {circle ? (
        <Ring cx={960} cy={485} r={253} start={12} duration={50} color={theme.orange} />
      ) : null}
      {concept ? (
        <Label x={960} y={140} start={40} size={56}>
          {concept}
        </Label>
      ) : null}
      <Label x={960} y={nameY} start={28}>
        {name}
      </Label>
    </Stage>
  );
};
