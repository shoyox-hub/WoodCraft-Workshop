# WoodCraft Workshop
## Task 4 – Levels Design Document

**Project:** Educational Game for WoodCraft Furniture  
**Task:** 4 – Levels  
**Version:** 1.0  
**Implementation:** Browser-based learning prototype; Unreal Engine 5 remains the proposed full-game platform.

---

## 1. Purpose and Design Approach

This document turns the Task 1 learning goals, Task 2 furniture-production workflow, and Task 3 mechanics into a sequence of playable learning levels. The player completes one sample job, **WC-001 – Wooden chair**, using the same fictional Pine stock records and component cut list already established in the project.

The levels follow a furniture maker's workflow: understand the order, confirm material, check safety, measure and mark, prepare components, assemble, finish, and inspect. Required stages unlock in sequence. Incorrect actions provide feedback and do not advance progression.

This is a guided educational simulation. Cutting and finishing are simplified interactions, not real machinery instructions or a substitute for supervised workshop training.

## 2. Learning Progression

| Level | Name | Learning goal | Furniture workflow stage | Completion condition |
|---|---|---|---|---|
| 1 | Order & Stock | LG-01 Wood Identification | Review WC-001 and confirm required Pine board and panel stock | Correct ST-P01 and ST-P02 records selected and validated |
| 2 | Workshop Safety | LG-06 Workshop Safety | Complete pre-tool safety review | Eye protection, dust mask, hearing protection, and clear work area confirmed |
| 3 | Measure & Mark | LG-02 Material Measurement | Read and measure the component cut list | Length, width, and thickness for all four component groups exactly match the sample cut list |
| 4 | Prepare Cuts | LG-03 Cutting Techniques | Prepare measured components | All four measured component groups marked Prepared through the guided interaction |
| 5 | Assembly | LG-04 Furniture Assembly | Place prepared components in sequence | Legs, cross supports, seat panel, and back supports placed in the defined order |
| 6 | Finish & Inspect | LG-05 Surface Finishing | Surface preparation, sample finish selection, final quality check | Sanding confirmation, valid sample finish, and all inspection items completed |

## 3. Sample Job Data

All values are fictional educational sample data reused from Task 2. They are not official WoodCraft Furniture manufacturing specifications, supplier prices, or a structurally validated chair design.

**Order:** WC-001 · Wooden chair · Quantity 1 · Preferred material Pine · Unit mm.

| Stock ID | Material | Description | Quantity | Illustrative unit cost |
|---|---|---|---:|---:|
| ST-P01 | Pine | Board, 2400 mm long | 4 boards | PKR 500 |
| ST-P02 | Pine | Panel, 1200 × 600 × 20 mm | 1 panel | PKR 1,300 |

| Component group | Length | Width | Thickness | Quantity |
|---|---:|---:|---:|---:|
| Chair legs | 450 mm | 45 mm | 45 mm | 4 |
| Seat panel | 420 mm | 420 mm | 20 mm | 1 |
| Back supports | 400 mm | 40 mm | 20 mm | 2 |
| Cross supports | 350 mm | 40 mm | 20 mm | 2 |

## 4. Level Details

### Level 1 – Order & Stock
The player reviews the order ID, product, quantity, and preferred material. They must select the Pine board record ST-P01 and panel record ST-P02. The application validates that stock records have unique IDs, required fields, valid quantities, and non-negative costs. Missing, duplicate, invalid, or unavailable stock stops progression with a clear message.

### Level 2 – Workshop Safety
The player confirms four basic simulated safety conditions: eye protection, dust mask, hearing protection, and a clear work area. All are required to unlock the measurement and guided cutting stages. These prompts are educational reminders only; actual workshop rules must be set by a qualified supervisor.

### Level 3 – Measure & Mark
The player reads the complete cut list and selects each of the four component groups. They enter length, width, and thickness in millimetres. Empty, non-numeric, zero, negative, and incorrect values are rejected with specific feedback. Accepted dimensions must exactly match the sample specification. The existing Task 3 Measure and Mark stock-fit rule is reused to confirm that the selected length can fit the relevant sample stock length.

### Level 4 – Prepare Cuts
The player selects each component group for a guided preparation confirmation. A component cannot be prepared until its measurements have been accepted. This activity represents a simplified learning step and does not simulate saw operation.

### Level 5 – Assembly
The player selects component groups in this order: chair legs, cross supports, seat panel, and back supports. An incorrect selection is rejected with the next required group named. Completed placements remain recorded so the player can retry without restarting.

### Level 6 – Finish & Inspect
The player confirms the simulated sanding coverage, chooses one of two sample finishes (water-based clear coat or natural oil finish), and completes four inspection items: components present, assembly complete, surface prepared, and finish recorded. The job cannot complete if any required item is missing.

## 5. Progression and Feedback Rules

- Levels unlock in order; later levels cannot be opened early.
- A completed level can be revisited.
- Incorrect input or actions never mark a level complete.
- Every failure provides a plain-language message and a retry path.
- Progress is held in browser memory for the current tab only. No account, network submission, or persistent save is used.
- The prototype does not award a speed bonus. The focus is accuracy and understanding.
- The final completion screen summarizes the six completed learning stages.

## 6. Performance and Security Checks

### Performance
The browser prototype uses static HTML, CSS, and JavaScript, with no animation loop, physics simulation, third-party runtime dependency, or network data request. Level content is rendered only when a level is opened or its state changes. The full Unreal Engine target remains 60 FPS at 1920 × 1080 (approximately 16.7 ms per frame), with the Task 2 limits for static objects, interactive objects, and active physics objects retained for the future 3D build. Runtime Unreal profiling is pending because no Unreal level build is part of this browser deliverable.

### Security and data integrity
- Sample order, stock, and cut-list records are local read-only constants.
- Stock IDs are checked for duplicates and required fields are validated before selection.
- Player inputs are trimmed, parsed, range-checked, and compared with the cut list before progress is recorded.
- Dynamic labels are inserted as text or escaped before HTML rendering.
- No external scripts, credentials, personal customer records, or server-side data are used.
- Progress is not trusted from a save file because the prototype does not implement persistent saves.
- The app is educational only; safety prompts are not operational safety instructions.

## 7. Scope and Limitations

The deliverable is a browser-based level progression prototype that demonstrates the six levels and their validation rules. It is not a full 3D Unreal Engine game. The guided cutting, assembly, sanding, and finishing interactions are represented through structured UI actions. Realistic 3D workshop environments, animations, tool interactions, audio, structural joinery validation, waste/yield calculations, live inventory integration, and multiplayer remain future development work.

---

**Deliverable:** Task 4 – Levels Design
