import { Composition, Folder } from "remotion";
import { NestedPyramid } from "./design-system/NestedPyramid";
import { Person } from "./kwml-part-1/legacy/Person";
import { ShadowTriangle } from "./kwml-part-1/legacy/ShadowTriangle";
import { ShellReveal } from "./kwml-part-1/legacy/ShellReveal";
import { BoyDiesManBorn } from "./kwml-part-1/BoyDiesManBorn";
import { ControlledBurn } from "./kwml-part-1/ControlledBurn";
import { FourArchetypes } from "./kwml-part-1/FourArchetypes";
import { Fragmented } from "./kwml-part-1/Fragmented";
import { HeroToWarrior } from "./kwml-part-1/HeroToWarrior";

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
      {/* content/11-26/masculine-archetypes/part-1-king-warrior-magician-lover (legacy style) */}
      <Folder name="kwml-part-1">
        <Composition
          id="kwml1-01-peterson"
          component={Person}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            src: "kwml-part-1/peterson.jpg",
            name: "Jordan Peterson",
            concept: "Crisis of masculinity",
            shape: "circle",
            focus: "45% 22%",
          }}
        />
        <Composition
          id="kwml1-02-hero-to-warrior"
          component={HeroToWarrior}
          durationInFrames={330}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="kwml1-03-musashi"
          component={Person}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            src: "kwml-part-1/musashi.jpg",
            name: "Miyamoto Musashi",
            shape: "arch",
            focus: "50% 50%",
          }}
        />
        <Composition
          id="kwml1-04-patriarchy-is-fear"
          component={ShellReveal}
          durationInFrames={270}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ outer: "Patriarchy", inner: "Fear" }}
        />
        <Composition
          id="kwml1-05-fragmented"
          component={Fragmented}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="kwml1-06-boy-dies-man-born"
          component={BoyDiesManBorn}
          durationInFrames={330}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="kwml1-07-ego-death"
          component={ControlledBurn}
          durationInFrames={360}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="kwml1-08-boys-pretending"
          component={ShellReveal}
          durationInFrames={270}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ outer: "Man", inner: "Wounded boy" }}
        />
        <Composition
          id="kwml1-09-four-archetypes"
          component={FourArchetypes}
          durationInFrames={360}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="kwml1-10-divine-child"
          component={ShadowTriangle}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ fullness: "Divine child", active: "High chair tyrant", passive: "Weakling prince" }}
        />
        <Composition
          id="kwml1-11-king"
          component={ShadowTriangle}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ fullness: "King", active: "Tyrant", passive: "Weakling" }}
        />
        <Composition
          id="kwml1-12-hero"
          component={ShadowTriangle}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ fullness: "Hero", active: "Bully", passive: "Coward" }}
        />
        <Composition
          id="kwml1-13-warrior"
          component={ShadowTriangle}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ fullness: "Warrior", active: "Sadist", passive: "Masochist" }}
        />
        <Composition
          id="kwml1-14-precocious-child"
          component={ShadowTriangle}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ fullness: "Precocious child", active: "Know-it-all", passive: "Dummy" }}
        />
        <Composition
          id="kwml1-15-magician"
          component={ShadowTriangle}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ fullness: "Magician", active: "Detached manipulator", passive: "Denying innocent one" }}
        />
        <Composition
          id="kwml1-16-oedipal-child"
          component={ShadowTriangle}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ fullness: "Oedipal child", active: "Mama's boy", passive: "Dreamer" }}
        />
        <Composition
          id="kwml1-17-lover"
          component={ShadowTriangle}
          durationInFrames={240}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ fullness: "Lover", active: "Addicted lover", passive: "Impotent lover" }}
        />
      </Folder>
    </>
  );
};
