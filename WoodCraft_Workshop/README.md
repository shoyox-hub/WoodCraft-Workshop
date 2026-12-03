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
5. Review the sample order, cut list, stock data, and workflow. All furniture dimensions, quantities, and costs are illustrative and require client confirmation.
6. Review the planned tests and their execution status.

## How to Run

The Task 2 published result is this public GitHub repository. It contains the Game Design Document, Task 1 learning goals, and Task 1/Task 2 test plans. These documents are the published deliverable for the current design stage. A playable game build will be produced during implementation in a later task. Unreal Engine 5 is the proposed engine.

## Task 2 Completion Checklist

| Requirement | Current Status | Evidence / Remaining Work |
|---|---|---|
| Build on Task 1 learning goals | Documented | Six goals mapped to gameplay activities in the GDD |
| Design around a furniture-making workflow | Documented as a proposal | Order, job specification, stock check, inspection, cut list, safety, production, and final inspection |
| Include realistic sample data | Example data added; client validation pending | Sample chair cut list and stock records; replace/confirm with WoodCraft data |
| Test plan | Prepared | Design, gameplay, performance, security, and data-integrity test cases |
| Performance checks | Planned; not executed | Requires an Unreal build, agreed target hardware, and profiling |
| Security/data-integrity checks | Planned; not executed | Requires implementation and repository/build review |
| Published result | Documentation published | GitHub repository is public; no playable build or demo yet |
| Mentor/client review | Pending | Confirm assumptions, dimensions, stock, costs, tolerances, platform, and curriculum |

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

Task 1 and Task 2 are documentation/design stages. The test plans are manual review and future build-verification plans; they are not automated tests. Gameplay, performance, and implementation security checks have not been executed because no playable build exists.

## Assumptions and Limitations

The original project brief does not specify the target age group, exact curriculum, platform, engine, official furniture specifications, stock records, prices, or hardware requirements. The beginner audience, Unreal Engine 5, 3D workshop, chair design, and all sample furniture data are proposed assumptions that require mentor/client confirmation. Real workshop safety instructions must be reviewed by a qualified person.

## Next Stage

Submit Task 2 for mentor review. After approval and confirmation of the outstanding assumptions, plan and implement the core gameplay mechanics for Task 3.

**Developer:** Hashir Ahmed
