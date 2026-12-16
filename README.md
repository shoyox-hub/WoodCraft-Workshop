# WoodCraft Workshop

Educational game project for WoodCraft Furniture.

**Current stage:** Task 6 – Build and Handover. Tasks 1–5 have been completed and Task 5 Playtesting has been accepted.

## Start here

**Live prototype:** https://shoyox-hub.github.io/WoodCraft-Workshop/

The prototype hub links to:
- **Workshop Learning Levels:** six sequential activities covering order and stock review, workshop safety, measurement, preparing cuts, assembly, and finishing/inspection.
- **Measure & Mark:** the original standalone measurement activity.

## What the project does

WoodCraft Workshop is a beginner-oriented educational prototype based on a fictional wooden-chair order. It introduces a simplified furniture-making workflow through short interactive activities, visual prompts, and input validation.

The current deliverable is a browser-based prototype built with HTML, CSS, and JavaScript. Unreal Engine 5 is the proposed platform for a future full 3D version; this repository does not contain a packaged Unreal game.

## First five minutes

1. Open the [live prototype hub](https://shoyox-hub.github.io/WoodCraft-Workshop/).
2. Select **Workshop Learning Levels** to start the six-stage learning experience.
3. Read the short prompt on Level 1 and select the two required Pine stock items for the sample chair order.
4. Continue through the safety checklist, measurement, preparation, assembly, and finishing/inspection activities. Complete each stage to unlock the next.
5. Return to the hub and open **Measure & Mark** to try the standalone measurement mechanic.

For a first-time usability session, let the tester explore without coaching. Record where they pause, make mistakes, request help, or complete an activity unaided.

## Project documents

1. [Task 1 – Learning Goals](WoodCraft_Workshop/Docs/WoodCraft_Learning_Goals.md)
2. [Task 2 – Game Design Document](WoodCraft_Workshop/Docs/WoodCraft_Game_Design.md)
3. [Task 3 – Mechanics Design](WoodCraft_Workshop/Docs/WoodCraft_Mechanics_Design.md)
4. [Task 4 – Levels Design](WoodCraft_Workshop/Docs/WoodCraft_Levels_Design.md)
5. [Task 5 – Playtest Plan](WoodCraft_Workshop/Tests/Task5_Playtest_Plan.md)
6. [Task 5 – Playtest Results](WoodCraft_Workshop/Tests/Task5_Playtest_Results.md)

## Run locally

1. Clone or download this repository.
2. Open `WoodCraft_Workshop/Prototype/index.html` in a modern browser to open the hub.
3. To open the six levels directly, open `WoodCraft_Workshop/Prototype/Levels/index.html`.
4. To open the standalone mechanic, open `WoodCraft_Workshop/Prototype/MeasureAndMark/index.html`.
5. To run automated tests, install Node.js 20 or later, open a terminal at the repository root, and run:

```bash
npm test
```

No package installation or local server is required for these static browser prototypes.

## Playtesting

The [Task 5 Playtest Plan](WoodCraft_Workshop/Tests/Task5_Playtest_Plan.md) describes the participant tasks and intended player feeling for each level. The [Playtest Results](WoodCraft_Workshop/Tests/Task5_Playtest_Results.md) records the original feedback, the six-level clarity redesign, returning-tester feedback, and the fresh Level 5 retest.

For future sessions, record participant background and prior exposure, do not coach during tasks, and keep observed actions separate from what participants say. Interpret first-time participants separately from returning or previously exposed participants.

## Automated tests

Run `npm test` from the repository root with Node.js 20 or later. It runs the Task 3 measurement tests and Task 4 level progression tests. GitHub Actions runs this suite on relevant repository changes.

## Sample data and scope

The prototype uses fictional sample order WC-001 (one wooden chair), Pine stock ST-P01 and ST-P02, and the component cut list documented in the GDD. Sample dimensions, quantities, and prices are illustrative, not official WoodCraft Furniture specifications or verified supplier prices.

Cutting, assembly, sanding, finishing, and safety interactions are simplified educational simulations. They are not real machinery instructions, operational safety certification, or a structurally validated chair design.

## Technology, performance and security

The current published deliverable is a static HTML, CSS, and JavaScript prototype hosted through GitHub Pages. It has no account system, server-side submission, or persistent save system. Input and progression checks are validated in the browser, and the repository is reviewed to avoid committing credentials or private customer information.

The proposed Unreal Engine 5 full-game target is 60 FPS at 1920 × 1080 (approximately 16.7 ms per frame). Unreal profiling and packaged-build performance checks are not applicable to the current browser prototype and remain future work.

## Handover and limitations

**Included:** learning goals, game design, mechanics design, six playable browser levels, the standalone Measure & Mark activity, playtest plan and results, automated tests, and this run guide.

**Not included:** a packaged Unreal Engine 5 game, real workshop or machinery simulation, account/progress-saving services, official WoodCraft Furniture production data, or verified manufacturing/safety procedures.

**Recommended next steps:** capture and add screenshots of the hub, standalone mechanic, and each of the six levels; complete a final manual browser check of the public link; and consider a future Unreal Engine 5 implementation with profiling on agreed target hardware.

## Task 6 handover

See [HANDOVER.md](HANDOVER.md) for what is included, what is intentionally out of scope, the remaining verification steps, and a submission-ready note.

## Repository

Public source repository: https://github.com/shoyox-hub/WoodCraft-Workshop

See [WoodCraft_Workshop/README.md](WoodCraft_Workshop/README.md) for the detailed project guide and project structure.
