# Task 4 – Levels Test Results

**Date:** 15 December 2026  
**Project:** WoodCraft Workshop  
**Automated test workflow:** [GitHub Actions run 49514444362](https://github.com/shoyox-hub/WoodCraft-Workshop/actions/runs/49514444362)  
**Deployment workflow:** [GitHub Pages run 49514444399](https://github.com/shoyox-hub/WoodCraft-Workshop/actions/runs/49514444399)

## Automated checks

| Check | Result | Evidence |
|---|---|---|
| Task 3 Measure and Mark automated tests | PASS | Included in `npm test` |
| Task 4 level progression tests | PASS | Included in `npm test` |
| Combined GitHub Actions test job | PASS | Run 49514444362 completed successfully |
| GitHub Pages deployment | PASS | Run 49514444399 completed successfully |

The automated suite covers valid and invalid stock selection, duplicate stock IDs, complete and incomplete safety checks, exact and invalid measurements, cut prerequisites, assembly order, and final inspection requirements.

## Manual checks still to perform

The following checks require opening the published page in a real browser and should not be marked passed until performed:

- Open the prototype hub and enter Workshop Learning Levels.
- Complete all six levels in sequence.
- Confirm locked levels cannot be opened early.
- Try blank, non-numeric, zero, negative, and incorrect measurements.
- Try preparing a component before measuring it.
- Try an incorrect assembly selection and confirm the correct next component is named.
- Complete the final inspection and confirm the 6 / 6 completion screen.
- Check the layout at desktop and mobile widths.

**Live prototype:** https://shoyox-hub.github.io/WoodCraft-Workshop/

## Performance and security status

The browser prototype is static HTML/CSS/JavaScript, with no animation loop, physics simulation, account system, persistent save, or external runtime script. Source-level validation and data-integrity checks are included in the automated tests. The Unreal Engine 3D target of 60 FPS at 1920 × 1080 remains a design target; runtime profiling is pending until a 3D build exists.

**Important:** The safety checklist and tool interactions are educational simulations, not certification or real-world machinery instructions.
