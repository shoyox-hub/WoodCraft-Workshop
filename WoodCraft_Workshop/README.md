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

The Task 2 deliverable is a set of design documents in this repository. Read the [Task 1 Learning Goals](Docs/WoodCraft_Learning_Goals.md), then the [Task 2 Game Design Document](Docs/WoodCraft_Game_Design.md), and use the [Task 2 Design Test Plan](Tests/Task2_Design_Test_Plan.md) to review the design checks. The [Task 1 Test Plan](Tests/Task1_Test_Plan.md) records the checks for the learning-goals deliverable.

## Task 2 Completion Checklist

| Requirement | Current Status | Evidence / Remaining Work |
|---|---|---|
| Build on Task 1 learning goals | Documented | Six goals mapped to gameplay activities in the GDD |
| Design around a furniture-making workflow | Documented as a proposal | Order, job specification, stock check, inspection, cut list, safety, production, and final inspection |
| Include realistic sample data | Fictional example data added for the prototype | Sample chair cut list and stock records; values demonstrate the proposed data structure and gameplay |
| Test plan | Prepared | Design, gameplay, performance, security, and data-integrity test cases |
| Performance design | Completed | GDD specifies the 60 FPS target, 16.7 ms frame budget, workshop object limits, and asset-loading plan |
| Security and data-integrity design | Completed | GDD specifies stock-file fields, validation rules, duplicate-ID handling, and clear failure behaviour |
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

Task 1 and Task 2 design deliverables are complete. The test plans include design reviews that can be checked against the documents and build-verification cases for later implementation. Runtime performance profiling, gameplay checks, and implementation-level security tests belong to the implementation stage and will be carried out once a playable build exists.

## Assumptions and Limitations

The original project brief does not specify the target age group, exact curriculum, platform, engine, official furniture specifications, stock records, prices, or hardware requirements. This prototype uses a proposed beginner audience, Unreal Engine 5, a 3D workshop, a wooden chair, and fictional sample furniture data to demonstrate the learning activities and gameplay flow. These are project design choices, not verified company specifications. Real workshop safety instructions must be reviewed by a qualified person before being used outside the simulation.

## Next Stage

Use the completed design as the basis for Task 3. Keep the prototype's sample dimensions, stock, costs, and tolerances clearly labelled as illustrative, and define the chosen platform and curriculum scope as implementation proceeds. A playable game build will be produced during implementation in a later task.

**Developer:** Hashir Ahmed
