# WoodCraft Workshop
## Task 3 – Mechanics Design Document

**Project:** Educational Game for WoodCraft Furniture  
**Developer:** Hashir Ahmed  
**Task:** 3 – Mechanics  
**Version:** 1.0  
**Engine:** Unreal Engine 5 (proposed)

---

## 1. Purpose

This document defines the player actions, game rules, feedback, and progression for the first WoodCraft Workshop prototype. It builds on the six learning goals in Task 1 and the workshop workflow, sample chair order, sample stock records, and validation rules in the Task 2 Game Design Document.

The mechanics describe a guided educational simulation. Tool interactions are simplified and non-operational; the game is not a substitute for supervised workshop training or instructions for operating real machinery.

## 2. Core Gameplay Loop

The main loop is:

1. Read the current job instruction.
2. Inspect the relevant material, component, or tool.
3. Make the requested selection or perform the guided interaction.
4. Submit or confirm the action.
5. Receive immediate feedback.
6. Correct mistakes where retries are allowed.
7. Complete the stage and unlock the next activity.

The player cannot skip a required stage by submitting invalid data or selecting an unavailable component. Completed stages remain recorded in the job progress.

## 3. Job and Progression States

The sample order is **WC-001 – Wooden Chair**, quantity **1**, using illustrative pine material data from the Task 2 GDD.

| State | Entry Condition | Player Action | Completion Condition |
|---|---|---|---|
| Order Review | New game or new job | Read product, quantity, material preference, and job requirements | Player confirms they have reviewed the order |
| Stock Review | Order reviewed | Inspect stock records and choose suitable available material | Required sample material is available and selected |
| Safety Check | Stock review complete | Review safety reminders and identify required protective equipment | All required safety questions are answered correctly |
| Measure and Mark | Safety check complete | Select a component, inspect its cut-list dimensions, and enter/confirm measurements | Required dimensions are valid and match the cut list |
| Guided Cut | Component measurement accepted | Select the measured component and confirm the guided cut interaction | Component is marked as prepared |
| Assembly | Required components prepared | Select components and place them into the highlighted assembly positions | Required components are placed in the defined sequence |
| Sand and Finish | Assembly complete | Complete surface coverage activity and select the sample finish | Required areas are covered and a valid finish is selected |
| Final Inspection | Finishing complete | Review the chair against the quality checklist | Required checklist items are completed |
| Job Complete | Inspection passed | Review score, retries, and learning feedback | Results screen is displayed |

If a required record is missing or invalid, the affected job stops and displays a clear message. It must not silently skip the record or proceed as if the data were valid.

## 4. Mechanics

### M-01: Order Review

**Purpose:** Help the player understand the work before production begins (LG-02).

**Player interaction:**
- Open the order panel.
- Review order ID WC-001, wooden chair, quantity 1, preferred material Pine, and measurement unit mm.
- Open the cut list to inspect the required components and quantities.
- Confirm the order review.

**Rules and feedback:**
- The player cannot enter the production stages until the order has been reviewed.
- The order is read-only sample data.
- The interface labels dimensions and prices as illustrative prototype values.

### M-02: Wood Identification and Stock Selection

**Purpose:** Teach basic wood identification and material selection (LG-01).

**Player interaction:**
- Inspect the available sample wood records.
- Select a wood sample to view its wood type, description/dimensions, stock ID, available quantity, and illustrative unit cost.
- Choose the Pine stock record for the sample chair order.

**Rules and feedback:**
- A selection is accepted only if the record exists, contains all required fields, and has sufficient sample stock for the activity.
- The game shows a confirmation with the selected stock ID and wood type.
- If stock is insufficient, show which material is unavailable and keep the order on the stock-review stage.
- Missing, malformed, duplicate-ID, or invalid stock records stop the affected order with a clear error. They are never treated as available stock.

**Example feedback:** "Not enough Pine stock is available for this order. Review the stock list before continuing."

### M-03: Workshop Safety Check

**Purpose:** Reinforce basic hazard recognition before simulated tool activities (LG-06).

**Player interaction:**
- Read the short safety reminder for the upcoming activity.
- Inspect the illustrated workshop scene.
- Select the required protective equipment and identify any highlighted unsafe condition in the scene.
- Submit the safety check.

**Rules and feedback:**
- The guided tool activity remains locked until the required safety check is passed.
- An incorrect answer displays a short explanation and allows another attempt.
- The activity uses simplified educational examples. It does not certify the player to use real tools or machinery.

### M-04: Measure and Mark

**Purpose:** Teach reading a cut list and checking component dimensions (LG-02).

**Player interaction:**
- Select a component from the sample chair cut list.
- View its required length, width, thickness, and quantity where applicable.
- Use the on-screen measuring guide to inspect the selected component.
- Enter the requested dimension in millimetres and submit it.

**Rules and validation:**
- Empty input: reject and request a value.
- Letters or other non-numeric input: reject and request a number in millimetres.
- Negative values: reject and explain that measurements cannot be negative.
- Zero or values outside the permitted component range: reject with a clear range message.
- A valid positive but incorrect measurement: explain the required value and allow retry.
- A correct measurement: accept it and mark that dimension as checked.
- The player must complete all required dimensions for the selected component before moving to the guided cut stage.
- If the cut-list component is missing a required dimension or quantity, stop the affected order and identify the incomplete specification.

**Example messages:**
- "Measurement required. Please enter a value."
- "Invalid input. Please enter a number in millimetres."
- "Measurement cannot be negative. Please enter a valid positive value."
- "Incorrect measurement. The required length is 450 mm. Please try again."
- "This component's specifications are incomplete. The order cannot continue until the missing information is corrected."

For this prototype, accepted measurements must match the illustrative cut-list value exactly. A tolerance system is not part of the current design.

### M-05: Guided Cutting

**Purpose:** Explain how cut-list information is used to prepare components (LG-03).

**Player interaction:**
- Select a component whose required measurements have been accepted.
- Review the component name and target dimensions.
- Align the on-screen guide with the highlighted component area.
- Confirm the simulated cut.

**Rules and feedback:**
- Only measured components can be submitted for the guided cut.
- The game checks the selected component and its accepted dimensions against the cut list.
- A mismatched or unmeasured component is rejected with a clear instruction.
- A successful interaction changes the component status to Prepared and records it in job progress.
- The interaction is a simplified animation and confirmation sequence, not a simulation of real saw operation.

### M-06: Furniture Assembly

**Purpose:** Teach component recognition and assembly order (LG-04).

**Player interaction:**
- Select a prepared chair component from the component list.
- Move it to the highlighted placement area.
- Confirm the placement when the component is aligned with its intended position.
- Repeat until all required components are placed.

**Rules and feedback:**
- Only prepared components can be placed.
- Each component has a defined target position and assembly order.
- A wrong component or incorrect placement is rejected; the target area remains highlighted.
- A correct placement snaps the component into its target position and updates progress.
- The player can retry without losing already completed placements.
- The prototype uses guided placement and does not teach structural joinery or load-bearing calculations.

### M-07: Sanding and Surface Finish

**Purpose:** Introduce surface preparation and finishing concepts (LG-05).

**Player interaction:**
- Select a completed chair surface.
- Follow the highlighted coverage areas with the simulated sanding interaction.
- Review the surface coverage indicator.
- Select the sample finish from the available choices and confirm.

**Rules and feedback:**
- A surface is marked prepared when all required highlighted areas have been covered.
- Incomplete coverage displays the remaining area and allows another attempt.
- A finish cannot be applied until the required sanding activity is complete.
- The game explains the purpose of surface preparation and finishing in plain language.
- The interaction is a visual learning activity, not a real-world finishing procedure.

### M-08: Final Inspection and Results

**Purpose:** Reinforce quality checking and summarize learning progress.

**Player interaction:**
- Review the completed chair and checklist.
- Confirm that all required components are present.
- Confirm that sanding and finishing activities are complete.
- Submit the final inspection.

**Rules and feedback:**
- The job completes only when all required checklist items pass.
- Missing components or unfinished activities are identified and linked to the relevant stage.
- The results screen shows completed activities, measurement accuracy, retries, safety-check result, and learning feedback.
- The score rewards correct completion and understanding rather than speed alone.

## 5. Interaction and Feedback Rules

- Every interactive action must have a visible response: selection highlight, progress update, confirmation, or error message.
- Instructions identify the current task, relevant component, required value, and next action.
- Invalid actions do not advance progression.
- Where correction is possible, the player can retry without restarting the entire order.
- Required order, cut-list, and stock reference data remain read-only during gameplay.
- The player can reopen the order and cut list for reference.
- The game must not rely on colour alone to communicate success or failure; use text and clear icons as well.

## 6. Data Used by the Mechanics

The mechanics reuse the fictional sample data in Task 2 rather than introducing a second set of dimensions or costs.

| Data | Example |
|---|---|
| Order ID | WC-001 |
| Product | Wooden chair |
| Quantity | 1 |
| Preferred wood | Pine |
| Stock IDs | ST-P01, ST-P02 |
| Chair leg | 450 × 45 × 45 mm, quantity 4 |
| Seat panel | 420 × 420 × 20 mm, quantity 1 |
| Back supports | 400 × 40 × 20 mm, quantity 2 |
| Cross supports | 350 × 40 × 20 mm, quantity 2 |
| Example unit costs | PKR 500 per board; PKR 1,300 per panel |

All names, dimensions, quantities, and costs above are fictional sample data for the prototype. They are not official WoodCraft Furniture specifications or verified production values.

## 7. Performance Design Checks

These are design targets to verify when a playable build exists, not claims of completed runtime profiling.

- Retain the Task 2 target of 60 FPS at 1920 × 1080, equivalent to approximately 16.7 ms per frame on the selected minimum-specification PC.
- Keep workshop props static unless interaction requires movement.
- Use event-driven interaction and state changes; avoid unnecessary Tick updates for measurement, selection, checklist, and progress logic.
- Keep only the currently relevant interaction prompts and placement highlights active.
- Limit simultaneous physics-simulated objects to the Task 2 target of approximately 10.
- Avoid loading assets during measurement submission, component selection, or other immediate interactions.
- Profile the workshop and activity transitions on the selected test hardware once an Unreal build exists. Record hardware, settings, frame time, and memory use.

## 8. Security and Data-Integrity Checks

- Treat order, cut-list, and stock records as read-only reference data during gameplay.
- Validate required fields before an activity starts: component ID/name, wood type where required, dimensions, and quantity.
- Reject missing, malformed, duplicate, negative, or out-of-range data. Do not assume a missing value is zero or silently skip a component.
- Validate player input before updating progress or accepting a measurement.
- Do not allow a player action to mark a component as measured or prepared unless the preceding requirements have passed.
- If a required record is invalid, stop the affected order and show a clear message identifying the problem.
- Do not store passwords, API keys, or personal customer information in the project.
- If save data is introduced later, validate loaded progress and do not trust edited save values.

## 9. Scope and Limitations

Task 3 defines the mechanics for the first guided wooden-chair activity. It does not implement the Unreal Engine gameplay systems. The following remain outside the current mechanics scope:

- Real machinery operation or detailed real-world tool instruction.
- Structural engineering, joinery calculations, and load testing.
- Live company inventory, customer orders, or supplier pricing.
- Multiple furniture products, multiplayer, and advanced workshop simulation.
- A tolerance-based measurement system.

The current mechanics are intended to guide the later implementation task. Runtime behaviour, performance, and security must be verified against a playable build.

---

**Prepared by:** Hashir Ahmed  
**Project:** Educational Game for WoodCraft Furniture  
**Deliverable:** Task 3 – Mechanics
