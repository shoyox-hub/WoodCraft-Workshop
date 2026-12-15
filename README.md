# WoodCraft Workshop

Educational game project for WoodCraft Furniture.

**Current stage:** Task 5 – Playtesting and usability improvements. Initial feedback, the six-level redesign, returning-tester feedback, and a Level 5 retest with two new testers are documented in the results file. Some participant background details remain to be collected.

## Start here

**Live prototype:** https://shoyox-hub.github.io/WoodCraft-Workshop/

The prototype hub links to:
- **Task 4 – Workshop Learning Levels:** six sequential activities for order and stock review, safety, measurement, guided preparation, assembly, and finishing/inspection.
- **Task 3 – Measure and Mark:** the original standalone measurement activity.

## Project documents

1. [Task 1 – Learning Goals](WoodCraft_Workshop/Docs/WoodCraft_Learning_Goals.md)
2. [Task 2 – Game Design Document](WoodCraft_Workshop/Docs/WoodCraft_Game_Design.md)
3. [Task 3 – Mechanics Design](WoodCraft_Workshop/Docs/WoodCraft_Mechanics_Design.md)
4. [Task 4 – Levels Design](WoodCraft_Workshop/Docs/WoodCraft_Levels_Design.md)
5. [Task 5 – Playtest Plan](WoodCraft_Workshop/Tests/Task5_Playtest_Plan.md)

## Playtest

The [Task 5 Playtest Plan](WoodCraft_Workshop/Tests/Task5_Playtest_Plan.md) defines the intended player feeling and observable behaviour for each of the six levels. It includes participant background and prior-exposure records, six main-path tasks, failure-path checks, and an observation template.

**How to run a session:** Open the live prototype above, or follow the local instructions in [WoodCraft_Workshop/README.md](WoodCraft_Workshop/README.md). Record each participant's background and whether they had seen, used, or helped build the prototype before giving the task prompts. Treat first-time/unexposed participants as the primary evidence for first-time usability; report participants who have seen, used, or helped build it separately and give their speed/confidence less weight. Do not coach participants during tasks. Record what they do separately from what they say.

**How to check the results:** Use the participant profile and observation tables in [Task5_Playtest_Results.md](WoodCraft_Workshop/Tests/Task5_Playtest_Results.md). Compare observed actions with each level's intended feeling, note whether participants completed tasks unaided, and document exact validation messages and recovery. Analyse first-time/unexposed participants separately from anyone who has seen, used, or helped build the prototype. Initial group feedback, returning-tester feedback on all six redesigned levels, and the two-new-tester Level 5 retest have been recorded in the results file. Some participant profile details remain outstanding.

## Automated tests

The existing automated tests check the prototype itself. Run all tests from the repository root with Node.js 20 or later:

```bash
npm test
```

This runs both the Task 3 measurement tests and Task 4 level progression tests. The written Task 5 plan covers human playtest tasks and failure paths; automated tests do not substitute for participant sessions.

## Sample data and scope

The levels reuse fictional sample order WC-001 (one wooden chair), Pine stock ST-P01 and ST-P02, and the Task 2 cut list. Sample dimensions, quantities, and prices are illustrative, not official WoodCraft Furniture specifications. Cutting, assembly, sanding, and finishing are simplified learning interactions, not real machinery instructions.

## Technology and limitations

The current playable deliverables are static HTML, CSS, and JavaScript hosted with GitHub Pages. Unreal Engine 5 remains the proposed platform for the future full 3D game. Unreal runtime profiling and operational safety validation remain pending until that build exists.

## Repository

See [WoodCraft_Workshop/README.md](WoodCraft_Workshop/README.md) for the detailed project guide, deliverables, local run instructions, automated test command, and project structure.
