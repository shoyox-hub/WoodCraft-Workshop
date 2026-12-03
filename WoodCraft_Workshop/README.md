# WoodCraft Workshop

An educational game project for WoodCraft Furniture.

**Developer:** Hashir Ahmed  
**Project:** Educational Game Development  
**Current Stage:** Task 2 – Design (design documentation and test plans published)

## Project Overview

WoodCraft Workshop is a proposed educational game that introduces beginners to woodworking and furniture manufacturing through a guided workshop order. The first learning project is a wooden chair.

## Task 1 – Learning Goals

Task 1 established six proposed learning areas:

1. Wood Identification
2. Material Measurement
3. Cutting Techniques
4. Furniture Assembly
5. Surface Finishing
6. Workshop Safety

See [WoodCraft_Learning_Goals.md](Docs/WoodCraft_Learning_Goals.md).

## Task 2 – Design Deliverables

- [Game Design Document](Docs/WoodCraft_Game_Design.md) – learning-goal mapping, furniture-maker workflow, first two minutes, sample job order, component cut list, sample stock records, UI, validation, scoring, scope, and performance/security considerations.
- [Task 2 Design Test Plan](Tests/Task2_Design_Test_Plan.md) – design-review checks and planned gameplay, performance, security, and data-integrity tests.

## How to Review

1. Read the [Task 1 Learning Goals](Docs/WoodCraft_Learning_Goals.md).
2. Read the [Task 2 Game Design Document](Docs/WoodCraft_Game_Design.md).
3. Review the [Task 2 Design Test Plan](Tests/Task2_Design_Test_Plan.md).
4. Check that each of the six learning goals maps to a proposed activity.
5. Review the sample order, cut list, stock data, and workflow. All furniture dimensions, quantities, and costs are fictional sample data created for this prototype.
6. Review the planned tests and their execution status.

## How to Run

The Task 2 published result is this public GitHub repository. It contains the Game Design Document, Task 1 learning goals, and Task 1/Task 2 test plans. These documents are the published deliverable for the current design stage. A playable game build will be produced during implementation in a later task. Unreal Engine 5 is the proposed engine.

## Task 2 Completion Checklist

| Requirement | Current Status | Evidence / Remaining Work |
|---|---|---|
| Build on Task 1 learning goals | Documented | Six goals mapped to gameplay activities in the GDD |
| Design around a furniture-making workflow | Documented as a proposal | Order, job specification, stock check, inspection, cut list, safety, production, and final inspection |
| Include realistic sample data | Fictional example data added for the prototype | Sample chair cut list and stock records; values demonstrate the proposed data structure and gameplay |
| Test plan | Prepared | Design, gameplay, performance, security, and data-integrity test cases |
| Performance checks | Design budget documented | GDD defines a provisional 60 FPS / 16.7 ms frame-time target, scene object limits, and asset-loading plan; runtime profiling remains for implementation |
| Security/data-integrity checks | Design rules documented | GDD defines stock-file fields, validation rules, duplicate-ID handling, and failure behaviour; runtime file and tampering tests remain for implementation |
| Published result | Documentation published | GitHub repository is public; no playable build or demo yet |

## Project Structure

```text
WoodCraft-Workshop/
├── README.md
└── WoodCraft_Workshop/
    ├── README.md
    ├── Docs/
    │   ├── WoodCraft_Learning_Goals.md
    │   └── WoodCraft_Game_Design.md
    └── Tests/
        ├── Task1_Test_Plan.md
        └── Task2_Design_Test_Plan.md
```

## Testing Status

Task 1 and Task 2 are documentation/design stages. The test plans are manual review and future build-verification plans; they are not automated tests. Design-level performance and stock-data security checks are documented in the GDD. Runtime profiling, gameplay verification, and implementation security tests have not been executed because no playable build exists.

## Assumptions and Limitations

The original project brief does not specify the target age group, exact curriculum, platform, engine, official furniture specifications, stock records, prices, or hardware requirements. This prototype uses a proposed beginner audience, Unreal Engine 5, a 3D workshop, a wooden chair, and fictional sample furniture data to demonstrate the learning activities and gameplay flow. These are project design choices, not verified company specifications. Real workshop safety instructions must be reviewed by a qualified person before being used outside the simulation.

## Next Stage

Use the completed design as the basis for Task 3. Keep the prototype's sample dimensions, stock, costs, and tolerances clearly labelled as illustrative, and define the chosen platform and curriculum scope as implementation proceeds.

**Developer:** Hashir Ahmed
