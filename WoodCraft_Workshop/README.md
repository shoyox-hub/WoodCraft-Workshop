# WoodCraft Workshop

An educational game project for WoodCraft Furniture.

**Developer:** Hashir Ahmed  
**Project:** Educational Game Development  
**Current Stage:** Task 3 – Mechanics (Measure and Mark browser prototype implemented; automated tests executed)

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

## Task 3 – Playable Measure and Mark Prototype

The first mechanic is implemented as a small browser prototype rather than an Unreal build, as allowed by the Task 3 mentor feedback.

- [Open the prototype source](Prototype/MeasureAndMark/index.html).
- [Measurement rule](Prototype/MeasureAndMark/measurement.js) validates both values before comparing them.
- [Automated tests](Tests/measurement.test.js) cover a valid cut, a cut that exceeds stock, and empty, non-numeric, zero, and negative values for both inputs.
- [Recorded test output](Tests/test-results.txt).
- [Automated test workflow](../../.github/workflows/measure-and-mark.yml).
- [GitHub Pages deployment workflow](../../.github/workflows/pages.yml).

**One-time live-demo setup:** The repository owner must open **Settings → Pages → Build and deployment**, select **GitHub Actions**, then rerun the **Publish Measure and Mark demo** workflow in the Actions tab. The live URL will be https://shoyox-hub.github.io/WoodCraft-Workshop/ after deployment succeeds.

### How to Run Locally

1. Download or clone the repository.
2. Open `WoodCraft_Workshop/Prototype/MeasureAndMark/index.html` in a modern web browser. No server or package installation is required.
3. The example starts with the Task 2 sample values: a 450 mm chair-leg cut and the 2400 mm Pine board from stock record ST-P01. Change either value and select **Check Cut Against Stock** to see the result.
4. To run automated tests, install Node.js 20 or later, open a terminal in the repository root, and run `npm test`.

The page uses a simple stylized workshop-inspired interface. Its two editable inputs and validation logic remain functional HTML/JavaScript controls; the artwork is not a flattened screenshot.

## Task 3 Completion Checklist

| Requirement | Current Status | Evidence / Remaining Work |
|---|---|---|
| Build on earlier project tasks | Documented | Mechanics follow the six Task 1 learning goals and Task 2 workflow |
| Define realistic furniture-making mechanics | Documented | Order review, stock selection, safety, measuring, guided cutting, assembly, finishing, and inspection |
| Use realistic sample data | Included as fictional prototype data | Reuses WC-001, Pine stock records ST-P01/ST-P02, and the Task 2 chair cut list |
| Handle wrong or empty input | Implemented | Browser prototype rejects empty, non-numeric, zero, and negative cut/stock values with plain messages |
| Test plan | Executed for this mechanic | Node.js tests cover pass, fail, and invalid input cases; see Tests/test-results.txt |
| Performance checks | Design targets documented | Retains the 60 FPS / 16.7 ms target and defines event-driven interaction and profiling checks |
| Security and data-integrity checks | Design rules documented | Read-only reference data, field validation, safe failure behaviour, and repository secret checks |
| Published result | Prototype source published; Pages deployment configured | Browser prototype is in the repository; live URL pending one-time repository Pages enablement by the repository owner |

## Project Structure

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
    │   └── WoodCraft_Mechanics_Design.md
    ├── Prototype/MeasureAndMark/
    │   ├── index.html
    │   ├── style.css
    │   ├── app.js
    │   └── measurement.js
    └── Tests/
        ├── Task1_Test_Plan.md
        ├── Task2_Design_Test_Plan.md
        ├── Task3_Mechanics_Test_Plan.md
        ├── measurement.test.js
        └── test-results.txt
```

## Testing Status

Task 1 and Task 2 documentation deliverables are complete. The Task 3 Measure and Mark browser mechanic has been implemented and its automated tests were run locally with Node.js v22.16.0. The recorded output reports 11 tests passed and 0 failed. The automated GitHub Actions workflow also runs the test suite on relevant pushes and pull requests. Runtime performance profiling for the full 3D game is not applicable to this small browser mechanic; broader game performance and production security checks remain for later implementation.

## Assumptions and Limitations

The original project brief does not specify the target age group, exact curriculum, platform, engine, official furniture specifications, stock records, prices, or hardware requirements. This prototype uses a proposed beginner audience, Unreal Engine 5, a 3D workshop, a wooden chair, and fictional sample furniture data to demonstrate the learning activities and gameplay flow. These are project design choices, not verified company specifications. Real workshop safety instructions must be reviewed by a qualified person before being used outside the simulation.

## Next Stage

The Measure and Mark browser prototype is the first implemented mechanic. Keep the sample dimensions and stock clearly labelled as fictional illustrative data. Future mechanics can be added to the browser prototype or moved into the planned Unreal Engine game after this small Task 3 deliverable is reviewed.

**Developer:** Hashir Ahmed
