import { Composition, Folder } from "remotion";
import { NestedPyramid } from "./design-system/NestedPyramid";
import { AssemblyLine, LOOP } from "./social-media-is-dead/AssemblyLine";
import { Interchangeable } from "./social-media-is-dead/Interchangeable";
import { TheMachine } from "./social-media-is-dead/TheMachine";

// One folder per video, compositions in the order they appear in the transcript.
// Renders go to the video's library/motion/ folder.

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Samples of the design system in each background mode (design.md) */}
      <Folder name="design-system">
        <Composition
          id="design-pyramid-light"
          component={NestedPyramid}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ mode: "light", outer: "Manhood", inner: "Boyhood" }}
        />
        <Composition
          id="design-pyramid-dark"
          component={NestedPyramid}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ mode: "dark", outer: "Manhood", inner: "Boyhood" }}
        />
        <Composition
          id="design-pyramid-accent"
          component={NestedPyramid}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ mode: "accent", outer: "Manhood", inner: "Boyhood" }}
        />
      </Folder>

      {/* The creator as a factory worker: three variations of one idea */}
      <Folder name="social-media-is-dead">
        <Composition
          id="social-media-is-dead-01a-assembly-line"
          component={AssemblyLine}
          durationInFrames={LOOP}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="social-media-is-dead-01b-interchangeable"
          component={Interchangeable}
          durationInFrames={420}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="social-media-is-dead-01c-the-machine"
          component={TheMachine}
          durationInFrames={480}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
