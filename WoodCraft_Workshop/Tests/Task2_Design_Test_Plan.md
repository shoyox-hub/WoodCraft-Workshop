# Task 2 – Design Test Plan

**Project:** WoodCraft Workshop  
**Task:** Task 2 – Design  
**Developer:** Hashir Ahmed  
**Version:** 1.4

## 1. Purpose

This plan checks whether the proposed design is understandable, follows a plausible furniture-making workflow, supports the six Task 1 learning goals, and accounts for input errors, performance, and basic security/data-integrity risks.

The checks below are a mixture of:
- **Design review:** Can be checked against the documents now.
- **Build verification:** Must be performed after the relevant gameplay or systems are implemented.

A planned test is not evidence that the feature has already been built or passed.

## 2. Design and Workflow Test Cases

| Test ID | Type | Test Scenario | Expected Result |
|---|---|---|---|
| TC-01 | Design review | Review the first two minutes of gameplay | The player understands the order, job specification, stock review, and first measurement activity. |
| TC-02 | Design review | Compare gameplay activities with the six Task 1 learning goals | Every learning goal maps to at least one activity. |
| TC-03 | Design review | Review the proposed furniture-maker workflow | The order, specification, stock check, material inspection, cut list, safety check, production activities, and final inspection appear in a logical sequence. |
| TC-04 | Design review | Review the sample chair cut list | Each component has a material, length, width, thickness, and quantity. Values are labelled as illustrative. |
| TC-05 | Design review | Review stock-shortage handling | The design identifies insufficient or missing material and does not allow the order to proceed as if stock were available. |
| TC-06 | Design review | Review missing or invalid stock-record handling | The design explains how missing or invalid stock details are identified, clearly reported, and prevented from being treated as available material. |
| TC-07 | Design review | Review sample cost information | Example costs are labelled as fictional prototype data, and the document explains that the sample cost breakdown is simplified and not calculated from the sample stock table. |
| TC-08 | Build verification | Enter the correct measurement, such as 450 mm | Accept only when it exactly matches the required sample component measurement. |
| TC-09 | Build verification | Enter an incorrect positive measurement, such as 45 mm | Show the required measurement and allow the player to retry. |
| TC-10 | Build verification | Submit an empty measurement | Request a value and do not advance. |
| TC-11 | Build verification | Enter letters, such as abc | Reject the input and explain that a number is required. |
| TC-12 | Build verification | Enter a negative measurement, such as -450 | Reject the value and explain that negative measurements are not allowed. |
| TC-13 | Build verification | Enter a value outside the permitted range | Reject it safely and explain that the value is outside the allowed range. |
| TC-14 | Build verification | Load a component with a missing dimension or quantity | Identify the incomplete record and prevent the related activity from proceeding. |
| TC-15 | Design review | Review workshop safety content | The design includes a safety briefing/check before simulated tool-use activities. |
| TC-16 | Design review | Review the final quality check | The player can review whether required components and finishing activities were completed. |

## 3. Performance Checks

These checks can be performed once an Unreal build exists. Record the hardware specifications used for each performance test.

| Test ID | Type | Test Scenario | Expected Result |
|---|---|---|---|
| TC-17 | Build verification | Profile the workshop on the selected prototype test hardware | Record frame rate, frame-time spikes, memory use, hardware specifications, and test conditions; compare results with the prototype's documented performance targets. |
| TC-18 | Build verification | Inspect workshop meshes, textures, materials, and collision | Assets use suitable levels of detail, texture sizes, and collision complexity for the selected test hardware. |
| TC-19 | Build verification | Observe performance while moving between workshop activities | No avoidable repeated loading or unnecessary per-frame work causes noticeable stutter. |
| TC-20 | Build verification | Check resource use after repeated activity transitions | Memory use remains stable; unused assets are released or managed appropriately. |

## 4. Security and Data-Integrity Checks

These checks are design requirements now and must be verified against the implementation later.

| Test ID | Type | Test Scenario | Expected Result |
|---|---|---|---|
| TC-21 | Build verification | Enter invalid, negative, extremely large, or non-numeric measurement values | Inputs are validated before use; invalid values do not crash the game or bypass the activity. |
| TC-22 | Build verification | Load a furniture or stock record with missing or invalid required fields | The record is rejected or flagged with a clear message; the game does not treat it as valid. |
| TC-23 | Repository review | Search project files and configuration for passwords, API keys, or private customer information | No secrets or unnecessary personal information are committed to the repository. |
| TC-24 | Build verification | Attempt to change read-only sample order or stock data through normal player interaction | The player cannot unintentionally alter protected reference data. |
| TC-25 | Build verification | If progress saving is implemented, load malformed or altered save data | The data is validated and handled safely without a crash or corrupted progression. |

## 5. Failure Handling Rules

The game must:
- Reject empty, non-numeric, negative, and out-of-range measurements.
- Show a clear message and allow correction where appropriate.
- Never crash or silently accept invalid measurement values.
- Identify missing furniture or stock information before the related activity starts.
- Show a stock-shortage message rather than pretending required materials are available.
- Avoid exposing secrets or private customer data.

For this prototype, measurements must match the required sample value exactly. Reject negative, empty, non-numeric, and out-of-range values.

## 6. Test Execution Status

No playable game build exists at this stage. Therefore, the build-verification tests have not been executed.

| Test IDs | Current Status | When to Execute |
|---|---|---|
| TC-01 to TC-07 | Ready for document review | Check against the Task 1 learning goals and the current Game Design Document |
| TC-08 to TC-16 | Not yet executed | After the relevant gameplay is implemented |
| TC-17 to TC-20 | Not yet executed | After a build exists; record the test hardware and compare results with the prototype's documented performance targets |
| TC-21 to TC-22 | Not yet executed | After input and data systems are implemented |
| TC-23 | Can be reviewed now and at each major update | During repository review |
| TC-24 to TC-25 | Not yet executed | If protected data and save systems are implemented |

## 7. Completion Evidence

For each executed build test, record:
- Test ID and date.
- Build/version tested.
- Hardware and settings where performance is involved.
- Steps performed.
- Expected and actual result.
- Pass/fail status.
- Screenshot, log, or short note as evidence.
- Any issue found and its resolution.

Do not mark a build-verification test as passed until it has actually been run against a build.

---

**End of Task 2 Design Test Plan**
