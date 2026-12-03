# WoodCraft Workshop

An educational game project for WoodCraft Furniture.

**Developer:** Hashir Ahmed  
**Project:** Educational Game Development  
**Current Stage:** Task 2 – Design (documentation prepared for review)

## Project Overview

WoodCraft Workshop is a proposed educational game that introduces beginners to woodworking and furniture manufacturing through interactive learning activities.

The initial concept focuses on making a wooden chair in a virtual woodworking workshop.

## Task 1 – Learning Goals

Task 1 established six proposed learning areas:

1. Wood Identification
2. Material Measurement
3. Cutting Techniques
4. Furniture Assembly
5. Surface Finishing
6. Workshop Safety

See [WoodCraft_Learning_Goals.md](Docs/WoodCraft_Learning_Goals.md) for the learning outcomes and activities.

## Task 2 – Game Design

Task 2 turns the learning goals into a proposed game concept, gameplay flow, interface, sample furniture data, and input-validation rules.

### Deliverables

- [Game Design Document](Docs/WoodCraft_Game_Design.md) – game overview, first two minutes, furniture data, gameplay flow, UI, validation, scoring, visual direction, scope, and assumptions.
- [Task 2 Design Test Plan](Tests/Task2_Design_Test_Plan.md) – design-review checks and planned normal-path and failure-path tests.

### How to Run

There is no playable game or executable in the current documentation stage.

1. Open this repository on GitHub.
2. Open the `WoodCraft_Workshop` project folder.
3. Open `Docs/WoodCraft_Game_Design.md` to review the proposed design.
4. Open `Tests/Task2_Design_Test_Plan.md` to review the planned checks.

### How to Check

1. Compare the game activities with the six learning goals in Task 1.
2. Review the chair components, wood types, dimensions, quantities, and illustrative prices in the design document.
3. Check the first two minutes and the proposed gameplay sequence.
4. Review the measurement rules for correct, incorrect, empty, non-numeric, and negative input.
5. Check that the test plan includes both normal and failure scenarios.
6. Confirm that sample furniture values are clearly labelled as examples, not official WoodCraft specifications.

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

## Testing

Task 1 and Task 2 are documentation and design stages. Their test plans are manual review checklists; they are not automated tests, and the proposed gameplay has not yet been implemented.

## Technology

- Unreal Engine 5 (proposed for later game development).
- Markdown for project documentation.
- GitHub for version control.

## Assumptions and Limitations

The original project brief does not specify the target age group, exact curriculum, platform, engine, or official furniture specifications. The proposed beginner audience, Unreal Engine direction, 3D workshop, chair design, and sample prices/dimensions require mentor or client confirmation before implementation.

## Next Stage

After the Task 2 design is reviewed and approved, the next stage is to plan and implement the core gameplay mechanics.

**Developer:** Hashir Ahmed
