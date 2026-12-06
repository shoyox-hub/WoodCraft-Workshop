# WoodCraft Workshop

Educational game project for WoodCraft Furniture, developed by Hashir Ahmed.

The project documentation is located in the [WoodCraft_Workshop](WoodCraft_Workshop/) folder.

## Current Stage

Task 3 – Mechanics. A playable browser prototype for the Measure and Mark mechanic is now included, with automated validation tests and a GitHub Pages deployment workflow. The prototype uses the fictional sample data from the Task 2 cut list and stock record.

## Review the Project

1. Read the [project README](WoodCraft_Workshop/README.md) for instructions on how to review the deliverables.
2. Read the [Task 1 Learning Goals](WoodCraft_Workshop/Docs/WoodCraft_Learning_Goals.md).
3. Read the [Task 2 Game Design Document](WoodCraft_Workshop/Docs/WoodCraft_Game_Design.md).
4. Review the [Task 1 Test Plan](WoodCraft_Workshop/Tests/Task1_Test_Plan.md).
5. Review the [Task 2 Design Test Plan](WoodCraft_Workshop/Tests/Task2_Design_Test_Plan.md).
6. Read the [Task 3 Mechanics Design Document](WoodCraft_Workshop/Docs/WoodCraft_Mechanics_Design.md).
7. Review the [Task 3 Mechanics Test Plan](WoodCraft_Workshop/Tests/Task3_Mechanics_Test_Plan.md).

## Technology

Unreal Engine 5 is the proposed development platform for later implementation. GitHub is used for version control and Markdown is used for project documentation.


## Task 3 Playable Prototype

- [Open the Measure and Mark prototype source](WoodCraft_Workshop/Prototype/MeasureAndMark/index.html).
- [View the automated test file](WoodCraft_Workshop/Tests/measurement.test.js).
- [View the recorded test output](WoodCraft_Workshop/Tests/test-results.txt).
- [View the test workflow](.github/workflows/measure-and-mark.yml).
- [View the GitHub Pages deployment workflow](.github/workflows/pages.yml).

GitHub Pages deployment is configured but still needs a one-time action by the repository owner: open **Settings → Pages → Build and deployment**, select **GitHub Actions**, then rerun the **Publish Measure and Mark demo** workflow under the Actions tab. The live URL will be https://shoyox-hub.github.io/WoodCraft-Workshop/ after deployment succeeds.