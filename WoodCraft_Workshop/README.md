# WoodCraft Workshop

Educational game project for WoodCraft Furniture.

**Current stage:** Task 6 – Build and Handover. Tasks 1–5 are complete, and Task 5 Playtesting has been accepted.  
**Prototype:** HTML, CSS and JavaScript, published through GitHub Pages  
**Full-game direction:** Unreal Engine 5 (proposed)

## Project overview

WoodCraft Workshop teaches beginners a simplified furniture-making workflow through one sample job: WC-001, a wooden chair. Each task builds on the previous deliverable and reuses the same fictional order, stock records, and component cut list.

## Completed project stages

### Task 1 – Learning Goals
Six learning areas: wood identification, material measurement, cutting techniques, furniture assembly, surface finishing, and workshop safety.

[Learning Goals](Docs/WoodCraft_Learning_Goals.md) · [Task 1 Test Plan](Tests/Task1_Test_Plan.md)

### Task 2 – Design
The GDD defines the beginner audience, furniture-maker workflow, WC-001 sample order, component cut list, Pine stock records, UI, validation, performance targets, and data-integrity rules.

[Game Design Document](Docs/WoodCraft_Game_Design.md) · [Task 2 Test Plan](Tests/Task2_Design_Test_Plan.md)

### Task 3 – Mechanics
The Measure and Mark mechanic validates a cut length against available stock and provides clear PASS, FAIL, and INVALID feedback.

[Mechanics Design](Docs/WoodCraft_Mechanics_Design.md) · [Task 3 Test Plan](Tests/Task3_Mechanics_Test_Plan.md) · [Standalone prototype](Prototype/MeasureAndMark/index.html)

### Task 4 – Levels
The six-level browser prototype turns the earlier workflow and mechanics into a sequential playable activity.

[Levels Design Document](Docs/WoodCraft_Levels_Design.md) · [Task 4 Test Plan](Tests/Task4_Levels_Test_Plan.md) · [Automated level tests](Tests/levels.test.js)

### Task 5 – Playtest
The playtest plan defines the intended player feeling for each level, first-time participant tasks, failure-path checks, and a structured observation record. It requires recording each participant's background and whether they had previously seen, used, or helped build the prototype.

[Task 5 Playtest Plan](Tests/Task5_Playtest_Plan.md) · [Task 5 Playtest Results](Tests/Task5_Playtest_Results.md)

**Status:** Task 5 Playtesting has been accepted. The results document records the initial feedback, the redesign and follow-up review across all six levels, and the separate Level 5 retest with two different friends. See [Task5_Playtest_Results.md](Tests/Task5_Playtest_Results.md).

## Live prototype

**Open the prototype hub:** https://shoyox-hub.github.io/WoodCraft-Workshop/

Choose **Workshop Learning Levels** for Task 4 or **Measure & Mark** for the standalone Task 3 activity.

## First five minutes

1. Open the live prototype hub: https://shoyox-hub.github.io/WoodCraft-Workshop/
2. Select **Workshop Learning Levels**.
3. Read the short Level 1 prompt and choose the two required Pine stock items for the sample chair order.
4. Complete the safety checklist, then continue through measurement, preparation, assembly, and finishing/inspection. Each level unlocks after the previous one is completed.
5. Return to the hub and open **Measure & Mark** to try the standalone measurement activity.

For a first-time playtest, give the participant the task without demonstrating or coaching. Observe where they pause, make mistakes, request help, or complete the activity unaided.

## How to run locally

1. Clone or download this repository.
2. Open `WoodCraft_Workshop/Prototype/index.html` in a modern browser to view the prototype hub.
3. Open `WoodCraft_Workshop/Prototype/Levels/index.html` to run the six levels directly.
4. Open `WoodCraft_Workshop/Prototype/MeasureAndMark/index.html` to run the original standalone mechanic.
5. To run automated tests, install Node.js 20 or later, open a terminal at the repository root, and run:

```bash
npm test
```

No package installation or server is required for the static browser prototypes.

## How to run and check a playtest

1. Read [Task5_Playtest_Plan.md](Tests/Task5_Playtest_Plan.md) before inviting participants.
2. Open the live prototype or run it locally using the steps above.
3. Before the session, record the participant's background, furniture-making experience, game/computer experience, and whether they have seen, used, or helped build the prototype. Classify exposure as A (first-time/unexposed), B (seen only), C (previously used), or D (helped develop). Treat A participants as the primary evidence for first-time usability. Report B, C, and D separately and give their speed/confidence less weight; a previously exposed participant breezing through Level 1 does not show that a new learner can do so.
4. Give the participant the main-path prompts in the playtest plan. Do not demonstrate the levels or coach them through the tasks.
5. Record observable actions, pauses, mistakes, backtracking, exact feedback messages, help requests, and whether each task was completed unaided. Keep participant comments separate from observed behaviour.
6. Run at least one failure-path check, such as leaving a required field empty or entering an invalid measurement. Record the exact response and whether the participant can recover.
7. Compare the observations with the intended player feeling and criteria written for each level. Label previously exposed participants and interpret their results separately.
8. Add actual session dates, participant codes, device/browser details, observations, and findings to [Task5_Playtest_Results.md](Tests/Task5_Playtest_Results.md). Do not report sessions or results that did not happen.

The written plan covers the human playtest. The `npm test` command separately checks automated Task 3 and Task 4 prototype behaviour; it does not replace participant testing. The six-level usability pass was kept to small clarity changes because the initial feedback identified confusion beyond Level 5: testers also struggled with the information and choices in Levels 3 and 6, alongside broader concerns about text, focus, and visual guidance. No new gameplay systems were added.

## Level sequence

| Level | Activity | Main completion check |
|---|---|---|
| 1 | Order & Stock | Select ST-P01 Pine board and ST-P02 Pine panel |
| 2 | Workshop Safety | Confirm all four safety checklist items |
| 3 | Measure & Mark | Match length, width, and thickness for all four component groups |
| 4 | Prepare Cuts | Prepare only measured component groups |
| 5 | Assembly | Place legs, cross supports, seat panel, and back supports in sequence |
| 6 | Finish & Inspect | Confirm simulated sanding, choose a sample finish, and pass final checks |

## Sample data

All sample data is fictional and reused from Task 2.

**Order:** WC-001 · Wooden chair · Quantity 1 · Pine · Millimetres.

| Stock ID | Description | Available quantity | Illustrative unit cost |
|---|---|---:|---:|
| ST-P01 | Pine board, 2400 mm long | 4 boards | PKR 500 |
| ST-P02 | Pine panel, 1200 × 600 × 20 mm | 1 panel | PKR 1,300 |

| Component | Length | Width | Thickness | Quantity |
|---|---:|---:|---:|---:|
| Chair legs | 450 mm | 45 mm | 45 mm | 4 |
| Seat panel | 420 mm | 420 mm | 20 mm | 1 |
| Back supports | 400 mm | 40 mm | 20 mm | 2 |
| Cross supports | 350 mm | 40 mm | 20 mm | 2 |

These values are illustrative learning data, not official WoodCraft Furniture specifications, verified supplier prices, or a structurally validated chair design.

## Testing

The root `npm test` command runs both the Task 3 measurement tests and Task 4 level progression tests. GitHub Actions runs the suite on relevant pushes and pull requests.

The Task 4 test plan defines manual browser checks, responsive layout checks, performance checks, and security/data-integrity checks. The Task 5 playtest plan defines human participant tasks and a failure path. Browser and participant tests should be marked complete only after they are actually performed. The full Unreal 3D target remains 60 FPS at 1920 × 1080 (approximately 16.7 ms per frame); Unreal profiling is pending because this deliverable is a browser prototype.

## Performance and security notes

- The browser prototype uses static local HTML, CSS, and JavaScript.
- There is no animation loop, physics simulation, account system, persistent save, server-side submission, or external runtime script.
- Stock and cut-list records are local read-only reference data.
- Stock records, player input, component dimensions, progression prerequisites, and assembly order are validated before progress is recorded.
- No passwords, API keys, or private customer data are included.
- Safety prompts and tool interactions are educational only; real workshop procedures require qualified supervision.

## Project structure

```text
WoodCraft-Workshop/
├── README.md
├── package.json
├── .github/workflows/
│   ├── measure-and-mark.yml
│   └── pages.yml
└── WoodCraft_Workshop/
    ├── README.md
    ├── Docs/
    │   ├── WoodCraft_Learning_Goals.md
    │   ├── WoodCraft_Game_Design.md
    │   ├── WoodCraft_Mechanics_Design.md
    │   └── WoodCraft_Levels_Design.md
    ├── Prototype/
    │   ├── index.html
    │   ├── MeasureAndMark/
    │   └── Levels/
    └── Tests/
        ├── Task1_Test_Plan.md
        ├── Task2_Design_Test_Plan.md
        ├── Task3_Mechanics_Test_Plan.md
        ├── Task4_Levels_Test_Plan.md
        ├── Task5_Playtest_Plan.md
        ├── measurement.test.js
        └── levels.test.js
```

## Assumptions and limitations

The original project brief does not provide official company stock records, product specifications, target hardware, or operational workshop procedures. The order, stock, dimensions, and prices in this prototype are fictional sample values from the existing project design. The browser prototype demonstrates progression and validation; it is not the finished Unreal Engine 3D game and does not provide real-world machinery training.

## Task 6 handover

**Included:** the learning goals, game design, mechanics design, six browser-based learning levels, standalone Measure & Mark activity, playtest plan and results, automated tests, and run instructions.

**Left out:** a packaged Unreal Engine 5 game, real machinery simulation or operational safety certification, official WoodCraft Furniture production data, account services, and persistent progress saving.

**Recommended next steps:** add screenshots of the prototype hub, standalone mechanic, and six levels; complete a final manual check of the published link; and consider a future Unreal Engine 5 implementation with performance profiling on agreed hardware.

The current published deliverable is the browser prototype. The Unreal Engine 5 version remains a proposed future direction, not a packaged build.
