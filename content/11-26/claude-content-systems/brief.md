# Brief: How to Build AI Agents

**Format:** a long-form value video (15–25 min), cut into tight chapters so the length never drags. The example is the content engine itself.
**Promise:** by the end, the viewer can design and build an agent for their own workflow.

## The angle

> **An AI agent isn't magic and it isn't code. It's a workflow you already do, written down clearly enough that something else can run it.**

Most "how to build AI agents" videos start with tools (n8n, LangChain, the API). That's why nobody understands them: they skip the thinking. You start from the system, and the tool comes last. That's your root-cause approach applied to AI, and it's why this can be *the* definitive version.

The proof: you're not explaining a demo, you're showing the system that made the video they're watching.

## Structure (point A → point B)

1. **Cold open (0:00–0:45).** Show the end state first: you vent an idea, and seconds later there's a folder with the idea, research, article and brief. "Everyone's talking about AI agents. Almost nobody understands how they actually work. Let me show you how I built this one."
2. **The misconception (0:45–2:00).** People think an agent is a prompt, or a tool, or code. It's actually three things: **context** (who you are, your taste), **workflow** (the steps), and **tools** (what it can touch). Draw it once; it's the map for the rest of the video.
3. **Step 1: Map the system (2:00–6:00).** The ideation section. Whiteboard the manual process before any AI: idea → research → script → film → transcript → images → motion graphics → article. Mark each step's input and output, and ask which steps need *your* taste and which are just process. This is the part everyone skips.
4. **Step 2: Build it (6:00–11:00).** Turn the map into files.
   - `CLAUDE.md` is the map: the structure and conventions.
   - **Reference files hold taste:** your brand, design system, writing voice.
   - **Skills hold workflow:** `idea`, `image-search`, `motion-graphics`, `copywriter`.
   - **Tools** are what the skills call: web search, image search, Remotion.
   The rule that makes it work: keep taste and workflow separate, so you can change one without breaking the other.
5. **Step 3: Where it is now (11:00–16:00).** A real run on a real video (Social Media is Dead works: vent → idea → research → article → brief). Narrate what each skill is doing and why.
6. **Step 4: Improve it, live (16:00–21:00).** The edit you make on camera. Show something the system gets wrong, fix the skill or reference file, and run it again: before vs. after. Point to the built-in loops: `copywriter` scores its own draft against your voice rubric until every criterion reaches 8/10, and memory keeps corrections across sessions. An agent is never finished; it compounds.
7. **Close (21:00–22:00).** Recap the four steps: **Map → Separate taste from workflow → Build → Loop.** "If you can describe how you do something, you can build an agent that does it."

## Hooks

- "Everyone's building AI agents. Almost nobody understands how they work."
- "This video was researched, structured and briefed by an AI agent I built. Here's exactly how."
- "An AI agent is just a workflow you've written down properly."
- "Stop starting with the tool. That's why your agents don't work."

## Keeping it concise

- Each step is a chapter with its own title card, so viewers can skip and the YouTube chapters do the work.
- Show the map from section 2 at the start of every chapter, with the current step highlighted.
- Cut the screen-recording dead time hard: show the input, then jump to the output.

## Motion graphics moments

- Context + workflow + tools: the three parts of an agent, built up one by one.
- The pipeline map: idea → … → article, with each step lighting up as it's automated.
- The loop: run → review → fix the skill → run again.

## Titles

- How to Build AI Agents (The Definitive Guide)
- Nobody Understands AI Agents. Here's How They Actually Work.
- I Built an AI Agent That Makes My Videos
- How to Build a Custom AI Agent for Anything

## Before filming

- **Decide the live edit** for step 4. A good one: something real you want changed in a skill, so the before/after is genuine.
- **Pick the demo run.** Use one idea from start to finish, ideally this video's own idea.md, to keep the loop tight.
- **Merged folder:** this idea absorbed the earlier `claude-content-systems` note (create, edit, reformat) as the "where it is now" section. `how-to-design-ai-agents` (the Maxed Client Engine) overlaps; keep it as a separate business-focused video, or fold its Client Engine example into the close as a second use case.
