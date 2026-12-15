# Task 5 – Playtest Results

**Project:** WoodCraft Workshop  
**Status:** Three friends tested the original prototype before the redesign. The same three friends later reviewed all six redesigned levels. Two different friends joined after the redesign for a fresh Level 5 retest. The developer also participated in a self-review, recorded separately and not counted as a tester. All five friends were video game players; none had woodworking experience. The friends' group background was reported as three university students and two people with CS degrees. Individual profiles and session details remain unconfirmed.  
**Results file:** Add only observations from sessions that have actually happened.

## Participant summary

Use participant codes only. Do not publish names, contact details, or other identifying information.

| Participant code | Background / role | Furniture-making experience | Game/computer experience | Exposure category (A/B/C/D) | Seen before? | Used before? | Helped build? | Date | Device / browser |
|---|---|---|---|---|---|---|---|---|---|
| P01–P03 | Three friends; all were video game players. Group background: university students / CS graduates (individual mapping not recorded). | None reported | Video game players | Initial session: first-time; later follow-up: previously used (C). Whether feedback contribution qualifies as design assistance needs confirmation. | No, before initial session | No, before initial session | They provided reviews/opinions; extent of design/build contribution not yet confirmed | Not yet recorded | Not yet recorded |
| P04–P05 | Two different friends; both were video game players. Group background: university students / CS graduates (individual mapping not recorded). | None reported | Video game players | New to the prototype at the Level 5 retest; formal category depends on whether they helped design/build it. | No | No | Not yet confirmed | Not yet recorded | Not yet recorded |

Exposure categories:
- **A – First-time / unexposed:** has not seen or used the prototype and did not help build it.
- **B – Seen only:** has seen a demonstration, screenshots, or walkthrough but has not used it.
- **C – Previously used:** has already interacted with or played the prototype.
- **D – Developer-assisted:** helped design or build the prototype.

Analyse category A as the primary evidence for first-time usability. Report B, C, and D separately. Do not use an exposed participant's quick completion as evidence that a first-time learner will understand a level. Exposed participants' observations can still help identify defects and unclear interface elements.

## First-round group observations

Three friends tested the original prototype before the redesign. They were video game players and had no woodworking experience. They had not seen or used the prototype before that first session. They also contributed reviews and opinions during development; the extent and timing of that contribution should be clarified before assigning a formal exposure category. The following points are documented as group-level feedback, not assigned to particular participants.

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

## Redesign implemented after the first round

The prototype was updated across all six levels:

1. Level 1: clearer order card and visual Pine stock choices.
2. Level 2: four large safety tiles with icons.
3. Level 3: clearer component and measurement cards.
4. Level 4: clearer preparation actions and status feedback.
5. Level 5: one assembly action at a time, with extra sequence information behind a reveal.
6. Level 6: separate sanding, visual finish choices, and a shorter inspection step.

The redesign uses shorter task prompts, larger visual action areas, icons, and more focused layouts. The existing mechanics and validation were retained.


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

The two new Level 5 testers have since completed the separate retest documented below. This developer walkthrough remains heuristic evidence only and is not counted as a participant session.


## Follow-up playtest – redesigned six-level prototype

**Participants:** The same three friends who tested the original prototype (returning / previously exposed participants).  
**Exposure category:** C – Previously used, because they had played the original version.  
**Coverage:** All six levels, after the visual redesign.  
**Dates, individual task observations, and participant-specific comments:** Not yet confirmed.

### Reported group feedback

The returning testers reported that:

- The redesigned prototype was much easier to understand.
- The added icons and visual hints helped them understand the activities.
- The overall experience felt significantly better.
- They no longer felt lost or confused and knew what they were supposed to do.

These are group-level comments because the feedback has not been attributed to individual participants.

### Interpretation

This is encouraging comparative feedback from people who had experienced the earlier version. It suggests that the shorter prompts, clearer visual hierarchy, icons, and more obvious next actions improved the perceived clarity of the six-level experience.

Because these three participants had already played the prototype, this follow-up does not establish that completely new players can understand it without prior exposure. The two different friends who joined after the redesign completed the separate fresh Level 5 retest below.

### Next action

The two fresh Level 5 testers have now completed the retest; see the targeted retest section below. Complete their participant background details and individual observations if those details were collected.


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

- People involved: Five friends plus the developer (six people total). The developer's self-review is not counted as a participant session.
- Initial playtest: Three friends tested the original prototype before the redesign.
- Redesigned six-level follow-up: The same three friends reviewed all six redesigned levels.
- Fresh Level 5 retest: Two different friends joined after the redesign. Both said they had not previously seen or used the prototype. Whether either helped design/build it has not yet been confirmed, so formal A classification remains provisional.
- Category B participants: Not yet established.
- Category C participants: The three original testers returned to review all six redesigned levels. The two new Level 5 testers are not classified until their design/build contribution is confirmed.
- Category D participants: Not yet established.
- First-round usability issues: Too much text, technical wording, small fonts, unclear focus, confusion about chair-leg selection, and missed finish selection.
- Follow-up result: Returning testers said the redesigned six-level experience was much easier to understand, icons and visual hints helped, and they no longer felt lost or confused about what to do.
- Changes made after playtesting: All six levels were redesigned with clearer prompts, more visual guidance, and more prominent actions. Automated tests passed and the updated prototype was deployed.
- Remaining documentation: Add the two Level 5 testers' backgrounds, furniture-making experience, game/computer experience, dates, and individual observations if available. Their prior exposure is recorded as not seen and not used; confirm that neither helped build the prototype before assigning formal Category A.

**Important:** Five friends participated across two stages, plus the developer (six people total). Three friends tested the original prototype and later reviewed all six redesigned levels. Two different friends joined only after the redesign for the fresh Level 5 retest. All five friends were gamers and had no woodworking experience; the group included three university students and two people with CS degrees, but individual backgrounds were not mapped. The developer's self-review is separate and is not a participant session. Do not invent individual details or attribute group feedback to a specific participant without evidence. Automated tests and developer walkthroughs are not participant playtest results.


## Targeted retest – redesigned Level 5

**Participants:** Two different friends (P04 and P05), who joined after the six-level redesign; they were not part of the original three-person playtest group.  
**Level:** Level 5 – Assembly.  
**Prior exposure:** Both testers were confirmed as new and reported that they had not previously seen or used the prototype. Whether either helped build the prototype remains unconfirmed, so formal Category A classification is provisional.

### Reported feedback

The user reported that both testers said:

- The instruction clearly communicates that the parts should be grouped together.
- The activity is straight to the point.
- The action shown on screen matches what they would do.

### Interpretation

This is positive feedback that the simplified Level 5 prompt communicates the intended assembly action clearly. The testers understood that the parts should be grouped together, which directly addresses the earlier confusion around what to do during assembly.

### Evidence still to record

- Confirm whether either tester helped design or build the prototype before assigning formal Category A status.
- Record each tester's first action, any hesitation or incorrect action, whether they completed the task without help, and their exact comments.
- Add session dates and any relevant participant background only if collected.

These two new testers completed the supervisor's requested Level 5 retest. Their feedback is currently recorded at group level; add individual observations if they were collected.
