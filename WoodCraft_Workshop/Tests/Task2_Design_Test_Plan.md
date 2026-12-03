# Task 2 – Design Test Plan

**Project:** WoodCraft Workshop  
**Task:** Task 2 – Design  
**Developer:** Hashir Ahmed  
**Version:** 1.1

## 1. Purpose

This test plan checks whether the proposed game design is understandable, consistent with the six learning goals, and prepared for common input and data errors.

These are design-review checks and planned gameplay tests. They do not mean that gameplay or input validation has already been implemented.

## 2. Test Cases

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC-01 | Review the first two minutes of gameplay | The player can understand the initial objective and first activity. |
| TC-02 | Check the six learning objectives | Each learning objective is represented by at least one proposed game activity. |
| TC-03 | Enter the correct measurement, 450 | The measurement is accepted when 450 mm is required. |
| TC-04 | Enter an incorrect measurement, 45 | A clear correction message is displayed and the player can retry. |
| TC-05 | Submit an empty measurement | The game requests a measurement and does not proceed. |
| TC-06 | Enter letters, such as abc | The game rejects the input and explains that a number is required. |
| TC-07 | Enter a negative measurement, such as -450 | The game rejects the value and explains that negative measurements are not allowed. |
| TC-08 | Review furniture data with a missing dimension or quantity | Missing information is identified and is not treated as valid data. |
| TC-09 | Review sample furniture prices and quantities | Values are clearly labelled as illustrative and the quantity-based cost calculation is consistent. |
| TC-10 | Review the proposed gameplay flow | Activities follow a logical order from receiving an order through the furniture-learning activities. |
| TC-11 | Review the workshop safety learning goal | The design includes a safety briefing or safety-check activity before relevant tool-use activities. |

## 3. Failure Handling

Invalid measurements must never be accepted.

The proposed game should display a clear message for:
- Empty input: request a measurement.
- Non-numeric input: explain that a number in millimetres is required.
- Negative input: explain that negative measurements are not allowed.
- Incorrect positive input: show the required measurement and allow another attempt.

The player must be able to correct the input without the game crashing or bypassing the activity.

Missing furniture information should also be identified before the player proceeds with the related activity.

## 4. Test Execution Status

All test cases are currently design-review checks or planned gameplay tests. They have not been executed against a playable build.

Actual gameplay testing will take place after the relevant mechanics have been implemented.

| Test ID | Status | Notes |
|---|---|---|
| TC-01 to TC-11 | Not yet executed | Planned for design review and later gameplay implementation. |

---

**End of Task 2 Design Test Plan**
