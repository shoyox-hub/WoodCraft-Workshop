# WoodCraft Workshop

An educational game project for WoodCraft Furniture.

**Developer:** Hashir Ahmed  
**Project:** Educational Game Development  
**Current Stage:** Task 3 – Mechanics (mechanics design documentation and test plan published)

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

## Task 3 – Mechanics Deliverables

- [Mechanics Design Document](Docs/WoodCraft_Mechanics_Design.md) – player actions, progression states, rules, feedback, and failure handling for order review, wood selection, safety, measuring, guided cutting, assembly, finishing, and final inspection.
- [Task 3 Mechanics Test Plan](Tests/Task3_Mechanics_Test_Plan.md) – design-review cases and planned main-path, failure-path, performance, and security/data-integrity build tests.

## How to Review

1. Read the [Task 1 Learning Goals](Docs/WoodCraft_Learning_Goals.md).
2. Read the [Task 2 Game Design Document](Docs/WoodCraft_Game_Design.md).
3. Review the [Task 2 Design Test Plan](Tests/Task2_Design_Test_Plan.md).
4. Read the [Task 3 Mechanics Design Document](Docs/WoodCraft_Mechanics_Design.md).
5. Review the [Task 3 Mechanics Test Plan](Tests/Task3_Mechanics_Test_Plan.md).
6. Check that each mechanic supports a Task 1 learning goal and follows the Task 2 furniture-making workflow.
7. Check that the order, stock IDs, cut-list dimensions, quantities, and example costs match the Task 2 sample data. All furniture data is fictional sample data created for this prototype.
8. Review the test cases and their execution status.

## How to Run

The current Task 3 deliverable is a set of design documents and a written test plan; it is not a playable game build. Read the Task 1 Learning Goals and Task 2 Game Design Document first, then read the Task 3 Mechanics Design Document. Use the Task 3 Mechanics Test Plan to review the defined design checks and the build tests planned for later implementation.

## Task 3 Completion Checklist

| Requirement | Current Status | Evidence / Remaining Work |
|---|---|---|
| Build on earlier project tasks | Documented | Mechanics follow the six Task 1 learning goals and Task 2 workflow |
| Define realistic furniture-making mechanics | Documented | Order review, stock selection, safety, measuring, guided cutting, assembly, finishing, and inspection |
| Use realistic sample data | Included as fictional prototype data | Reuses WC-001, Pine stock records ST-P01/ST-P02, and the Task 2 chair cut list |
| Handle wrong or empty input | Rules documented | Measurement validation, clear feedback, retries, and stop behaviour for incomplete records |
| Test plan | Prepared | Design reviews plus main-path and failure-path build tests |
| Performance checks | Design targets documented | Retains the 60 FPS / 16.7 ms target and defines event-driven interaction and profiling checks |
| Security and data-integrity checks | Design rules documented | Read-only reference data, field validation, safe failure behaviour, and repository secret checks |
| Published result | Documentation published | Public GitHub repository; no playable Unreal build or live demo yet |

## Project Structure

```text
WoodCraft-Workshop/
├── README.md
└── WoodCraft_Workshop/
    ├── README.md
    ├── Docs/
    │   ├── WoodCraft_Learning_Goals.md
    │   ├── WoodCraft_Game_Design.md
    │   └── WoodCraft_Mechanics_Design.md
    └── Tests/
        ├── Task1_Test_Plan.md
        ├── Task2_Design_Test_Plan.md
        └── Task3_Mechanics_Test_Plan.md
```

## Testing Status

Task 1 and Task 2 documentation deliverables are complete. The Task 3 mechanics document and written test plan are published for review. Task 3 design-review cases can be checked against the documents now. Gameplay, failure-path, runtime performance, and implementation-level security tests have not been executed because no playable Unreal Engine build is included in this documentation deliverable. Those build-verification tests must be run once the relevant mechanics are implemented.

## Assumptions and Limitations

The original project brief does not specify the target age group, exact curriculum, platform, engine, official furniture specifications, stock records, prices, or hardware requirements. This prototype uses a proposed beginner audience, Unreal Engine 5, a 3D workshop, a wooden chair, and fictional sample furniture data to demonstrate the learning activities and gameplay flow. These are project design choices, not verified company specifications. Real workshop safety instructions must be reviewed by a qualified person before being used outside the simulation.

## Next Stage

Use the Task 3 mechanics as the basis for implementation. Keep the sample dimensions, stock, costs, and mechanics clearly labelled as illustrative. Implement the guided interactions in Unreal Engine and execute the build-verification tests before claiming runtime results.

**Developer:** Hashir Ahmed
