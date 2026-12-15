# Task 4 – Levels Test Plan

**Project:** WoodCraft Workshop  
**Task:** 4 – Levels  
**Version:** 1.0

## 1. Purpose

Verify that the six browser-based levels follow the WC-001 wooden-chair workflow, reuse the Task 2 sample data and Task 3 Measure and Mark rule, prevent invalid progression, and provide clear recovery messages.

## 2. Automated Functional Tests

Run from the repository root with Node.js 20 or later:

```bash
npm test
```

The test suite includes the earlier Task 3 measurement tests and `Tests/levels.test.js`.

| Test ID | Scenario | Expected result |
|---|---|---|
| L-01 | Select ST-P01 and ST-P02 for WC-001 | Level 1 accepts the Pine board and panel |
| L-02 | Leave a stock selection empty | Clear message; level does not complete |
| L-03 | Supply duplicate stock IDs | Stock validation rejects the records |
| L-04 | Complete all four safety checks | Level 2 passes |
| L-05 | Omit one safety check | Level 2 remains incomplete with a named checklist message |
| L-06 | Enter 450 × 45 × 45 for chair legs | Level 3 accepts the exact cut-list dimensions |
| L-07 | Enter empty, text, zero, negative, or incorrect dimensions | Level 3 rejects the input with a clear message |
| L-08 | Prepare a component before measuring it | Level 4 rejects the action |
| L-09 | Prepare a component after measurement | Level 4 accepts the guided preparation |
| L-10 | Select seat panel before chair legs in assembly | Level 5 rejects the wrong sequence and identifies the next component |
| L-11 | Confirm sanding and choose a valid finish, but omit inspection items | Level 6 remains incomplete |
| L-12 | Complete sanding, choose a sample finish, and pass all inspection items | Level 6 passes |

## 3. Manual Browser Test Plan

| Test ID | Scenario | Expected result |
|---|---|---|
| M-01 | Open the live level page on desktop Chrome | Level 1 is visible and the remaining levels are locked |
| M-02 | Complete levels 1 through 6 in order | Each completed level is marked done and the next level unlocks |
| M-03 | Try opening a locked level | No navigation or progression occurs |
| M-04 | Enter invalid dimensions in Level 3 | Error feedback appears; the component is not marked measured |
| M-05 | Try preparing an unmeasured component | A clear instruction appears and the component remains unprepared |
| M-06 | Choose an incorrect assembly component | The expected next component is named; existing placements remain |
| M-07 | Complete the final level | Completion summary shows 6 / 6 levels complete |
| M-08 | Resize to a narrow mobile viewport | Navigation, inputs, tables, and buttons remain usable without horizontal page overflow |

## 4. Performance Checks

| Test ID | Check | Expected result / status |
|---|---|---|
| P-01 | Inspect browser page load and runtime dependencies | Static local assets; no third-party runtime scripts or external data requests |
| P-02 | Complete all six levels while observing CPU use | No continuous game loop, physics simulation, or unnecessary recurring work |
| P-03 | Check level transitions and repeated input | No duplicate event handling or progressive slowdown |
| P-04 | Profile the planned Unreal 3D build at 1920 × 1080 | Target 60 FPS / 16.7 ms frame time; record hardware and measured results when a 3D build exists |

## 5. Security and Data-Integrity Checks

| Test ID | Check | Expected result / status |
|---|---|---|
| S-01 | Review source for external scripts, credentials, or API keys | None required or included |
| S-02 | Submit blank, text, zero, negative, and incorrect dimensions | Values rejected before progress changes |
| S-03 | Validate stock IDs and records | Missing fields, invalid quantities/costs, and duplicate IDs are rejected |
| S-04 | Inspect browser storage/network use | No customer data, account data, persistent progress, or network submission |
| S-05 | Review safety wording | Clearly labelled as educational simulation, not real-world certification or machinery instruction |

## 6. Execution Status

- **Automated tests: PASS.** The GitHub Actions run [49514444362](https://github.com/shoyox-hub/WoodCraft-Workshop/actions/runs/49514444362) completed successfully on 15 December 2026. It ran `npm test`, which includes both the Task 3 measurement suite and the new Task 4 level progression suite. See [Task 4 test results](Task4_Levels_Test_Results.md).
- **GitHub Pages deployment: PASS.** The deployment run [49514444399](https://github.com/shoyox-hub/WoodCraft-Workshop/actions/runs/49514444399) completed successfully on 15 December 2026.
- Manual browser tests: still need a hands-on check on the published page and should be recorded with the actual browser/device used.
- Manual browser tests: execute on the published GitHub Pages link and record the actual browser/device used.
- Unreal 3D performance profiling: pending; this Task 4 deliverable is a browser prototype, not a packaged Unreal build.
- Security/data-integrity checks: source-level checks are defined above; runtime checks should be repeated if persistence, server services, or external data are added.

Record actual results, date, browser/version, and any defects found before marking manual checks as passed.
