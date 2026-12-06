# Task 3 – Mechanics Test Plan

**Project:** WoodCraft Workshop  
**Task:** Task 3 – Mechanics  
**Developer:** Hashir Ahmed  
**Version:** 1.0

---

## 1. Purpose

This plan checks whether the Task 3 mechanics are clearly defined, follow the furniture-making workflow in the Task 2 Game Design Document, and support the six Task 1 learning goals.

It includes:
- **Design reviews:** Can be checked against the Task 1, Task 2, and Task 3 documents now.
- **Build verification:** Must be run after the mechanics are implemented in Unreal Engine.

A planned test is not evidence that a feature has been implemented or passed.

## 2. Design Review Test Cases

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-01 | Compare Task 3 mechanics with the six Task 1 learning goals | Wood identification, measurement, cutting, assembly, finishing, and safety each have a corresponding mechanic. |
| TC-02 | Compare mechanics with the Task 2 furniture-making workflow | The sequence follows order review, stock review, safety, measuring, cutting, assembly, finishing, and inspection. |
| TC-03 | Review the order-review mechanic | The player can inspect WC-001, product, quantity, preferred wood, cut list, and measurement unit before production. |
| TC-04 | Review the wood-selection mechanic | The design explains how the player inspects sample wood records and how insufficient or invalid stock is handled. |
| TC-05 | Review the safety-check mechanic | Guided tool activities remain locked until the required safety check is passed. |
| TC-06 | Review measurement validation rules | Empty, non-numeric, negative, zero, out-of-range, and incorrect positive values have defined responses; correct values are accepted. |
| TC-07 | Review missing component-data handling | Missing required dimensions or quantity stop the affected order and produce a clear message; the component is not silently skipped. |
| TC-08 | Review the guided-cut mechanic | Only components with accepted measurements can be prepared; mismatched selections are rejected. |
| TC-09 | Review the assembly mechanic | Only prepared components can be placed, and incorrect placement is rejected with a retry path. |
| TC-10 | Review sanding and finishing progression | Finishing remains unavailable until required surface coverage is complete. |
| TC-11 | Review final inspection and results | The job cannot complete with missing components or unfinished required activities; results summarize learning progress. |
| TC-12 | Review sample data consistency | Task 3 reuses the Task 2 order, stock IDs, cut-list dimensions, quantities, and illustrative costs without presenting them as official business data. |
| TC-13 | Review performance design checks | The document retains the 60 FPS / 16.7 ms target and defines event-driven interactions, limited physics, and profiling for implementation. |
| TC-14 | Review security and data-integrity rules | Reference data is read-only, required fields are validated, invalid records stop the affected order, and secrets/personal customer data are excluded. |

## 3. Build Verification – Main Path

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-15 | Start the WC-001 wooden-chair order and review the order | Order details and cut list are displayed, and the player can confirm review. |
| TC-16 | Select a valid Pine sample stock record | The selected stock ID and wood type are shown, and the player can continue if sample stock is sufficient. |
| TC-17 | Complete the safety check correctly | The safety stage is marked complete and the next guided activity unlocks. |
| TC-18 | Submit the correct sample measurement, such as 450 mm for a chair leg | The measurement is accepted and recorded for the selected component. |
| TC-19 | Complete a guided cut for a measured component | The component changes to Prepared and appears in the progress list. |
| TC-20 | Place a prepared component in its correct highlighted assembly position | The component snaps into place and assembly progress updates. |
| TC-21 | Complete the required sanding coverage and select a valid sample finish | The surface and finishing stages are marked complete. |
| TC-22 | Complete all final inspection checklist items | The job completes and the results screen displays learning feedback and progress. |

## 4. Build Verification – Failure and Recovery Paths

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-23 | Submit an empty measurement | Show "Measurement required. Please enter a value." Do not advance or crash. |
| TC-24 | Enter letters such as abc | Reject the value and ask for a number in millimetres. Do not advance or crash. |
| TC-25 | Enter a negative measurement such as -450 | Reject the value and explain that measurements cannot be negative. Do not advance or crash. |
| TC-26 | Enter zero or a value outside the permitted range | Reject the value and show a clear range message. Do not advance or crash. |
| TC-27 | Enter a valid positive but incorrect measurement such as 45 instead of 450 | Show the required value and allow the player to retry. |
| TC-28 | Load a component record with a missing dimension or quantity | Stop the affected order and identify the incomplete component data. Do not silently skip it or crash. |
| TC-29 | Select a stock record with insufficient available quantity | Show which material is insufficient and keep the player on stock review. |
| TC-30 | Attempt to prepare a component before its measurements are accepted | Reject the action and explain that measurement must be completed first. |
| TC-31 | Attempt to place an unprepared or incorrect component during assembly | Reject the placement, preserve completed placements, and show the correct target. |
| TC-32 | Attempt to finish a surface before required sanding coverage is complete | Keep finishing locked and identify the remaining required activity. |
| TC-33 | Attempt final inspection with a missing component or incomplete finishing stage | Identify the incomplete checklist item and prevent job completion. |

## 5. Performance Verification

Run these tests after a playable build exists. Record the test PC specifications, resolution, graphics settings, build version, and test conditions.

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-34 | Profile the workshop and guided activities | Record average frame rate, frame time, spikes, and memory use; compare with the 60 FPS / 16.7 ms design target. |
| TC-35 | Move between mechanics and workshop stages repeatedly | No avoidable loading during immediate interactions and no repeated asset buildup. |
| TC-36 | Inspect active objects and per-frame logic during gameplay | Static props do not perform unnecessary Tick work; physics-simulated objects remain within the design target. |

## 6. Security and Data-Integrity Verification

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-37 | Load sample stock or cut-list data with missing, malformed, duplicate, or invalid fields | Reject the affected data, show a clear message, and stop the affected order safely. |
| TC-38 | Attempt to alter read-only reference data through normal gameplay | Reference order, cut-list, and stock values remain unchanged. |
| TC-39 | Review repository files for passwords, API keys, or private customer information | No secrets or unnecessary personal customer information are committed. |
| TC-40 | If save data is implemented, load malformed or edited progress data | Validate the data and handle it safely without crashing or granting invalid progression. |

## 7. Test Execution Status

The Measure and Mark mechanic is implemented as a small browser prototype in `Prototype/MeasureAndMark/`. It uses the Task 2 sample cut length (450 mm chair leg) and stock length (2400 mm Pine board, ST-P01). The automated Node.js test suite was executed locally with Node.js v22.16.0. Its recorded output is in `Tests/test-results.txt`.

| Test IDs | Current Status | When to Execute |
|---|---|---|
| TC-01 to TC-14 | Ready for design review | Review against the Task 1 learning goals, Task 2 GDD, and Task 3 Mechanics Design Document |
| TC-15 to TC-18 (Measure and Mark scope only) | Executed in browser prototype | PASS: 450 mm cut fits 2400 mm stock; invalid and insufficient-stock paths are covered by automated tests |
| TC-34 to TC-36 | Not applicable to this small browser mechanic / pending for full game | Profile the full 3D workshop when that build exists |
| TC-37 to TC-40 | Not yet executed, except repository review TC-39 can be performed now | During implementation and repository reviews; TC-40 only if save data is implemented |

## 8. Evidence to Record

For each executed build test, record:
- Test ID and date.
- Build/version tested.
- Hardware and settings for performance tests.
- Steps performed.
- Expected and actual result.
- Pass/fail status.
- Screenshot, log, or short note as evidence.
- Any issue found and its resolution.

Do not mark a build-verification test as passed until it has actually been run. The browser mechanic tests were run with `node --test WoodCraft_Workshop/Tests/measurement.test.js`; the saved output reports 11 tests passed and 0 failed. See [test-results.txt](test-results.txt). The GitHub Actions workflow repeats the tests on relevant repository changes.

---

**End of Task 3 Mechanics Test Plan**
