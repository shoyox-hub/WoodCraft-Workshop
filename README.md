# WoodCraft Workshop

Educational game project for WoodCraft Furniture.

**Current stage:** Task 4 – Levels. The repository contains the earlier learning goals, game design, Measure and Mark mechanic, and a six-level browser learning prototype.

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

## Tests

- [Task 4 Levels Test Plan](WoodCraft_Workshop/Tests/Task4_Levels_Test_Plan.md)
- [Level progression automated tests](WoodCraft_Workshop/Tests/levels.test.js)
- [Task 3 measurement tests](WoodCraft_Workshop/Tests/measurement.test.js)
- [GitHub Actions test workflow](.github/workflows/measure-and-mark.yml)

Run all automated tests from the repository root with Node.js 20 or later:

```bash
npm test
```

## Sample data and scope

The levels reuse fictional sample order WC-001 (one wooden chair), Pine stock ST-P01 and ST-P02, and the Task 2 cut list. Sample dimensions, quantities, and prices are illustrative, not official WoodCraft Furniture specifications. Cutting, assembly, sanding, and finishing are simplified learning interactions, not real machinery instructions.

## Technology and limitations

The current playable deliverables are static HTML, CSS, and JavaScript hosted with GitHub Pages. Unreal Engine 5 remains the proposed platform for the future full 3D game. Unreal runtime profiling and operational safety validation remain pending until that build exists.

## Repository

See [WoodCraft_Workshop/README.md](WoodCraft_Workshop/README.md) for the detailed project guide, deliverables, local run instructions, test status, and project structure.
