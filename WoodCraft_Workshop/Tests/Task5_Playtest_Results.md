# Task 5 – Playtest Results

**Project:** WoodCraft Workshop  
**Status:** Initial participant feedback received; exact participant count, profiles, and individual session details still need to be confirmed and recorded.  
**Results file:** Add only observations from sessions that have actually happened.

## Participant summary

Use participant codes only. Do not publish names, contact details, or other identifying information.

| Participant code | Background / role | Furniture-making experience | Game/computer experience | Exposure category (A/B/C/D) | Seen before? | Used before? | Helped build? | Date | Device / browser |
|---|---|---|---|---|---|---|---|---|---|
| Add code after confirming participant count | Background and experience not yet recorded | Not yet recorded | Not yet recorded | Not yet established | Not yet established | Not yet established | Not yet established | Not yet recorded | Not yet recorded |

Exposure categories:
- **A – First-time / unexposed:** has not seen or used the prototype and did not help build it.
- **B – Seen only:** has seen a demonstration, screenshots, or walkthrough but has not used it.
- **C – Previously used:** has already interacted with or played the prototype.
- **D – Developer-assisted:** helped design or build the prototype.

Analyse category A as the primary evidence for first-time usability. Report B, C, and D separately. Do not use an exposed participant's quick completion as evidence that a first-time learner will understand a level. Exposed participants' observations can still help identify defects and unclear interface elements.

## First-round group observations

Friends provided initial playtest feedback. The exact participant count, individual attribution, participant backgrounds, and prior exposure have not yet been confirmed. The following points are therefore documented as group-level feedback, not assigned to particular participants.

| Finding ID | Area | Reported observation | Initial interpretation | Priority |
|---|---|---|---|---|
| F-01 | Overall instructions | Testers felt there was too much text and too many instructions to read. | Reduce reading and present only the current task. | Major |
| F-02 | Language | Instructions felt too technical and some activities were hard to understand. | Replace technical wording with short, beginner-friendly language. | Major |
| F-03 | Readability | A tester reported that the font was too small. | Increase text size, spacing, and contrast. | Major |
| F-04 | Visual design / focus | The prototype felt more like a webpage than a video game; testers found it hard to focus because too much information was visible. | Strengthen the game-like presentation and simplify each screen around one clear objective. | Major |
| F-05 | Chair-leg selection | Testers did not understand what to do when asked to select the four required chair legs. | Make the required quantity explicit, show selection progress (for example, 0/4), and clearly indicate how to continue. | Blocking |
| F-06 | Finish selection | Testers did not notice the finish-selection option. | Show the finish choices visually and explain each option in plain language. | Blocking |

### Proposed changes to test

1. Show one short objective at a time and remove unnecessary on-screen text.
2. Increase font size and improve spacing and contrast.
3. Use beginner-friendly labels and explain unfamiliar terms.
4. For chair legs, state “Select 4 legs”, show a visible 0/4 counter, highlight selected pieces, and provide a clear Continue action only when four are selected.
5. For finishing, show visual examples of each finish with a short description and a clear selection state.
6. Make the interface feel more like a guided workshop game rather than a text-heavy webpage.

These are proposed improvements, not changes already implemented. Retest the affected activities after the prototype is updated.


## Developer first-time walkthrough – Level 5

**Reviewer:** Developer (self-review; not counted as a participant session)  
**Exposure:** The reviewer knows the project, so this is a heuristic walkthrough rather than independent first-time-player evidence.  
**Level reviewed:** Level 5 – Assembly

### Observations

- The assembly activity itself was understandable and did not cause significant difficulty during this walkthrough.
- The screen contained too much text, making it feel more like a webpage than a game.
- Scrolling felt unnatural for a game activity; the reviewer preferred having the required information and action visible on one screen.
- The visual typography did not feel sufficiently game-like.
- The reviewer suggested short, animated, pre-level tutorials: briefly demonstrate the action, explain the objective, then let the player press Start/OK to begin.

### Interpretation and next action

The main issue noticed in this walkthrough was presentation and information density, not the assembly mechanic. Keep the current focused assembly action, but simplify the Level 5 screen so the objective and next action are immediately visible without unnecessary reading or scrolling. Treat animated tutorials and a broader visual redesign as later improvements; do not expand the scope of this targeted retest.

This self-review does **not** replace the required two fresh, unexposed testers. Their Level 5 sessions must be recorded separately, without coaching or explaining the controls.

## Session observation log

Add one row per task and participant. Record what happened, not what you assume the participant felt.

| Participant | Exposure category | Level / task | Action observed | Pause / hesitation | Error / backtrack | Help requested | Completed unaided? | Exact feedback/message |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

## Participant comments

For each participant, record separately:
- What they said was clear or unclear:
- What they thought the task asked them to do:
- Self-reported confidence (1–5), if collected:
- Unexpected behaviour:
- Any suggestion they made:

## Findings and proposed changes

| Finding ID | Level | Participant code(s) | Exposure category | Expected behaviour | Actual observed behaviour | Severity (blocking / major / minor) | Proposed change | Retest case |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

## Summary

- Number of genuine sessions completed: Not yet confirmed
- Number of category A first-time participants: Not yet established.
- Number of category B participants: Not yet established.
- Number of category C participants: Not yet established.
- Number of category D participants: Not yet established.
- Most important usability issue: Players struggled to understand what to do, especially chair-leg selection and finish selection.
- Most unexpected reported behaviour: Testers did not notice the finish-selection option and did not understand the four-chair-leg selection task.
- Changes made after playtesting: The Assembly screen was previously simplified to focus on one next component-group action. The developer's first-time walkthrough identified remaining presentation issues: text density, scrolling, and a webpage-like feel. A further Level 5 simplification is the next targeted change.
- Items still requiring retest: Chair-leg selection, finish selection, instructions, readability, and overall screen focus.

**Important:** Initial feedback has been received, but the number of sessions and individual participant profiles, exposure categories, and task-by-task observations still need to be confirmed from your notes or recollection. Do not invent details or attribute group feedback to a specific participant without evidence. Automated tests and developer walkthroughs are not participant playtest results.
