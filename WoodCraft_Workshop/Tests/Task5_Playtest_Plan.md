# Task 5 – Playtest Plan

**Project:** WoodCraft Workshop  
**Task:** 5 – Playtest  
**Status:** Initial friend feedback has been received and documented; a developer walkthrough of Level 5 has also been recorded. Two fresh, unexposed Level 5 retests remain pending.

## 1. Purpose

Find out whether a first-time learner can understand and complete the six WoodCraft Workshop levels without being coached. Record observable behaviour separately from opinions. The intended feeling for each level is the standard against which observations are interpreted.

Use the fictional WC-001 wooden-chair order and the existing Pine stock records. These are illustrative learning data, not official WoodCraft Furniture specifications or verified supplier prices.

## 2. Tester profile and prior exposure

Complete one record for every participant before the session. Do not invent names, backgrounds, or exposure status. Use a participant code in the report and keep personal contact details out of the repository.

| Field | Record |
|---|---|
| Participant code | P-01, P-02, etc. |
| Name or agreed identifier | |
| Background / role | e.g. furniture maker, woodworking learner, student, other |
| Furniture-making experience | None / beginner / intermediate / experienced; add brief detail |
| Game / computer experience | Brief description |
| Seen this prototype before? | Yes / No / Unsure |
| Used or played this prototype before? | Yes / No / Unsure |
| Helped design or build this prototype? | Yes / No |
| Date and session mode | |
| Device, browser and screen size | |

**Prior-exposure handling rule:** Before testing, classify each participant as (A) first-time/unexposed, (B) has seen a demonstration or screenshots but has not used the prototype, (C) has used/played the prototype before, or (D) helped design/build it. Record the participant's own answers and do not guess. Analyse A participants as the primary evidence for first-time usability. Report B, C, and D participants separately; give their level-completion speed, confidence, and lack of hesitation less weight when judging whether a new learner can understand the level. Their observations can still reveal navigation issues, unclear wording, or defects. If an exposed participant breezes through Level 1, do not treat that as evidence that a first-time furniture learner will do the same. Never pool exposed and unexposed results into one success rate without showing the groups separately.

## 3. Session rules

1. Explain that the prototype is being tested, not the participant. Ask permission to take notes before starting.
2. Do not demonstrate the levels, explain controls, point out the correct choice, or correct mistakes during a task.
3. Read each task prompt exactly as written. If the participant asks for help, record the question and the help requested; only intervene if they cannot continue or safety/accessibility requires it.
4. Record actions and outcomes: clicks, selections, entered values, errors, pauses, backtracking, task completion, and any help requested. Do not infer feelings from facial expressions alone.
5. After each level, ask a short neutral question such as “What, if anything, was unclear?” Keep the answer separate from observed behaviour.
6. Do not claim that a session occurred until a real participant has completed it.

## 4. Intended player feelings and observation criteria

### Level 1 – Order & Stock
**Intended feeling:** Confident, welcomed, and oriented. The player understands the WC-001 wooden-chair order and feels able to inspect the Pine stock before production.

**Observe:**
- Can the player identify the product, order quantity, and material?
- Can they understand the ST-P01 Pine board and ST-P02 Pine panel records?
- Can they select the required stock without a hint?
- Do they confuse stock dimensions, quantities, or illustrative costs?

### Level 2 – Workshop Safety
**Intended feeling:** Responsible and prepared, not frightened or overwhelmed. The player understands that checking the workshop and protective equipment is a normal step before work begins.

**Observe:**
- Does the player understand each safety checklist item?
- Do they complete the checks before trying to continue?
- Can they tell which item is still incomplete?
- Do they treat the checklist as meaningful preparation or just click through it?

### Level 3 – Measure & Mark
**Intended feeling:** Focused and capable. The player feels that careful measurement is manageable and that the game gives useful guidance when a value is wrong.

**Observe:**
- Can the player match component names with the cut-list dimensions?
- Do they enter length, width, and thickness in the intended fields?
- Do they notice and understand validation messages?
- Can they recover from an empty, non-numeric, zero, negative, or incorrect measurement without help?

### Level 4 – Prepare Cuts
**Intended feeling:** Ready and deliberate. The player understands that preparation follows measurement and that each component must be checked before moving on.

**Observe:**
- Does the player understand which components are ready to prepare?
- Do they attempt to prepare an unmeasured component?
- Do they understand why the game blocks that action?
- Can they complete the guided preparation after measuring the component?

### Level 5 – Assembly
**Intended feeling:** Engaged and progressively accomplished. The player understands how the chair parts fit into an ordered assembly process and feels able to build it step by step.

**Observe:**
- Can the player identify the next component required?
- Do they follow the intended order: chair legs, cross supports, seat panel, then back supports?
- What happens when they select a component out of order?
- Does the feedback help them recover without losing earlier progress?

### Level 6 – Finish & Inspect
**Intended feeling:** Proud and careful. The player feels they are completing a product, while understanding that finishing and inspection are quality checks rather than decoration alone.

**Observe:**
- Does the player understand the sanding and finish-selection steps?
- Do they complete the inspection items rather than skip them?
- Can they identify what remains incomplete?
- Does the final completion state make it clear what they have achieved?

## 5. Main-path playtest tasks

Read these prompts without adding instructions:

| Task | Participant prompt | Expected observable outcome |
|---|---|---|
| MP-01 | “You have received order WC-001 for one wooden chair. Review the order and choose the Pine stock needed for the listed components.” | Correctly reviews the order and selects ST-P01 and ST-P02. |
| MP-02 | “Before beginning work, prepare the workshop for this job.” | Completes all four safety checks. |
| MP-03 | “Measure and mark the chair components using the dimensions shown in the cut list.” | Enters the specified length, width, and thickness for all four component groups. |
| MP-04 | “Prepare the components that are ready for the next stage.” | Completes the guided preparation for measured components. |
| MP-05 | “Assemble the chair by placing the required components in the order the activity asks for.” | Completes the expected assembly sequence. |
| MP-06 | “Complete the finishing and final inspection for the chair.” | Completes sanding, selects a valid sample finish, and passes all inspection checks. |

## 6. Failure-path checks

Run at least one failure-path check with a participant, and use the additional cases where practical.

| Test ID | Input or action | Expected result |
|---|---|---|
| FP-01 | Leave a required stock selection empty in Level 1 | Clear message identifies the missing selection; progression is blocked without a crash. |
| FP-02 | Leave one safety item unchecked in Level 2 | Level remains incomplete and identifies the missing check. |
| FP-03 | Enter an empty, non-numeric, zero, negative, or incorrect measurement in Level 3 | Clear validation feedback; component is not marked measured. |
| FP-04 | Try preparing a component before measuring it in Level 4 | Action is blocked with a clear explanation. |
| FP-05 | Choose the wrong component in Level 5 | Feedback identifies the expected next component; existing progress remains. |
| FP-06 | Skip an inspection item in Level 6 | Completion is blocked and the missing inspection item is identified. |

Record the exact input/action, displayed message, participant response, whether they recovered unaided, and whether the page remained usable.

## 7. Observation record

Complete a row for each task and participant.

| Participant | Level / task | Action observed (not interpretation) | Pause / hesitation | Error or backtrack | Help requested? | Completed unaided? | Exact message shown |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

After each level, record separately:

- Participant's own comment:
- What they believed the task asked them to do:
- Confidence rating (1–5), self-reported:
- Any unexpected behaviour:
- Tester interpretation / possible design issue:

## 8. Review criteria

Compare observed behaviour with the intended feeling for that level. A feeling is not confirmed merely because a participant says they liked the level. Look for evidence such as independent task completion, appropriate decisions, understandable recovery from errors, and limited need for help.

For every issue, record:
- Level and participant code.
- Exact action or input that triggered it.
- Expected behaviour and actual behaviour.
- Whether prior exposure may have affected the result.
- Severity (blocking, major confusion, minor friction).
- Proposed change and a retest case.

Report first-time participants separately from participants who had seen or used the prototype. A small convenience sample is exploratory feedback, not proof that all furniture makers or learners will behave the same way.

## 9. Results location and current status

Record completed participant profiles, session notes, findings, and proposed changes in [Task5_Playtest_Results.md](Task5_Playtest_Results.md). Keep names and contact details out of the public repository; use participant codes only. The results file contains initial group-level feedback and a developer walkthrough. Add the two fresh Level 5 retest sessions there when completed.


Initial friend feedback has been collected, but the exact participant count, individual profiles, prior exposure, session dates, and task-by-task observations still need confirmation. Do not mark any participant task as passed based on a developer walkthrough or automated test. The two fresh Level 5 retests must be recorded separately once they happen.

The existing automated prototype suite remains available from the repository root:

```bash
npm test
```

This runs the Task 3 measurement tests and Task 4 level progression tests. It checks software behaviour; it does not replace observing real participants.
