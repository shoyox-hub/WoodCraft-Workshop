# WoodCraft Workshop
## Game Design Document (GDD)

**Project:** Educational Game for WoodCraft Furniture  
**Developer:** Hashir Ahmed  
**Task:** 2 – Design  
**Version:** 1.2  
**Engine:** Unreal Engine 5 (proposed)

---

## 1. Game Overview

WoodCraft Workshop is a proposed educational 3D game designed to introduce beginners to the basic stages of furniture production. Players work through a simulated workshop order, from understanding the customer's requirements and checking materials to measuring, cutting, assembling, finishing, and inspecting a wooden chair.

The game is an educational simulation, not a replacement for supervised real-world workshop training. All tool interactions will be guided and simplified.

## 2. Learning Objectives

The game builds on the six learning goals established in Task 1:

- Identify common wood types and their uses.
- Understand material measurements and units.
- Understand how components are prepared to specified dimensions.
- Identify and assemble furniture components in the correct order.
- Understand sanding and basic surface finishing.
- Recognize workshop hazards and safe working practices.

## 3. Target Audience

**Proposed audience:** Beginners with little or no woodworking experience.

Instructions will use plain language, visual demonstrations, and step-by-step activities. The final age group, reading level, and educational requirements require mentor or client confirmation.

## 4. Realistic Furniture-Making Workflow

The design follows a simplified furniture-maker workflow. The player should understand why each stage happens and what information is needed before moving to the next stage.

1. **Receive the customer order:** Review the product, requested quantity, required material, dimensions, and estimated completion requirements.
2. **Review the job specification:** Check the component list and understand the measurements and quantities needed for one chair.
3. **Check material stock:** Compare the required wood type and approximate stock available in the workshop. Identify insufficient or missing stock before starting.
4. **Inspect and select materials:** Choose suitable boards and identify visible defects in the simulated activity. The game explains that damaged or unsuitable stock should be set aside for review.
5. **Prepare a cut list:** Review each component's length, width, thickness, and quantity. The cut list becomes the reference for the measuring activity.
6. **Complete the safety check:** Review the relevant safety reminder and select the required protective equipment before simulated tool activities.
7. **Measure and mark components:** Enter or select measurements in millimetres and compare them with the cut list.
8. **Complete guided cutting:** Follow a simplified, non-operational cutting interaction. The game checks that the selected component and target dimensions match the job specification.
9. **Assemble the chair:** Identify the components and place them in the correct assembly sequence.
10. **Sand and finish:** Choose the appropriate learning activity and identify when the surface is ready for the next stage.
11. **Inspect the finished item:** Check the chair against a simple quality checklist, such as correct components, visible fit, and completion of finishing.
12. **Review the job result:** See the learning score, material usage, mistakes, and feedback.

This is a teaching sequence. Actual workshop methods, tolerances, machinery, and safety procedures must be confirmed by a qualified WoodCraft representative before being presented as real operating instructions.

## 5. First Two Minutes of Gameplay

**00:00–00:30 – Workshop introduction**  
The player enters the workshop and receives a short explanation of the work area and the learning objective.

**00:30–01:00 – Customer order**  
A sample order requests one wooden chair. The player sees the product, material preference, component list, dimensions, quantities, and illustrative estimated material cost.

**01:00–01:30 – Job and stock review**  
The player reviews the cut list and checks the sample wood stock available in the workshop. If stock is insufficient, the game explains which material is missing instead of allowing the job to continue as if everything were available.

**01:30–02:00 – First measurement**  
The player selects a chair component and enters its required measurement in millimetres. The game validates the value and provides a clear response.

## 6. Illustrative Chair Order and Material Data

**Important:** The following values are fictional prototype data to demonstrate the proposed data structure. They are not WoodCraft Furniture specifications, supplier quotations, or verified manufacturing dimensions. They must be replaced or approved by the client before production use.

### Sample job order

| Field | Example Value |
|---|---|
| Order ID | WC-001 |
| Product | Wooden chair |
| Order quantity | 1 chair |
| Preferred material | Pine |
| Measurement unit | Millimetres (mm) |
| Order status | New |
| Estimated material cost | PKR 3,300 (illustrative) |

### Example component cut list

| Component | Wood Type | Length | Width | Thickness | Quantity per Chair |
|---|---|---:|---:|---:|---:|
| Chair legs | Pine | 450 mm | 45 mm | 45 mm | 4 |
| Seat panel | Pine | 420 mm | 420 mm | 20 mm | 1 |
| Back supports | Pine | 400 mm | 40 mm | 20 mm | 2 |
| Cross supports | Pine | 350 mm | 40 mm | 20 mm | 2 |

These dimensions are simplified examples for the game. They do not constitute a structurally validated chair design.

### Example stock record

| Stock ID | Wood Type | Stock Description | Available Quantity | Example Unit Cost |
|---|---|---|---:|---:|
| ST-P01 | Pine | Board, 2400 mm long | 4 boards | PKR 500 per board |
| ST-P02 | Pine | Panel, 1200 × 600 × 20 mm | 1 panel | PKR 1,300 per panel |

The sample stock list is intentionally small for teaching. The prototype should compare required material with available stock and show a clear shortage message when the required material is unavailable. A proper cutting/yield calculation and allowance for defects or waste will be designed only after the client confirms real stock sizes and workshop practices.

### Example cost breakdown

| Material Group | Illustrative Cost |
|---|---:|
| Chair-leg material | PKR 1,200 |
| Seat panel | PKR 1,200 |
| Back-support material | PKR 500 |
| Cross-support material | PKR 400 |
| **Total** | **PKR 3,300** |

The cost breakdown is a simplified learning example, not a verified calculation from the sample stock table. Before implementation, the cost model must be made consistent with the approved stock units, purchase quantities, offcuts, and waste rules.

## 7. Gameplay Activities and Task 1 Mapping

| Gameplay Activity | Related Learning Goal |
|---|---|
| Identify and select wood samples | LG-01 Wood Identification |
| Read the job specification and measure components | LG-02 Material Measurement |
| Follow a guided cut list activity | LG-03 Cutting Techniques |
| Place chair components in assembly order | LG-04 Furniture Assembly |
| Complete sanding and finishing learning activity | LG-05 Surface Finishing |
| Complete a safety briefing and hazard check | LG-06 Workshop Safety |

## 8. User Interface Design

### Main Menu
- Start Workshop
- Learning Activities
- Instructions
- Settings
- Exit

### Order Screen
- Order ID and product name.
- Requested quantity.
- Material preference.
- Component cut list.
- Illustrative estimated cost.
- Job status.

### Stock Screen
- Material type and stock ID.
- Stock dimensions and available quantity.
- Selectable material samples.
- Clear shortage or unavailable-stock message.

### Workshop Screen
- Current job stage.
- Selected component and required dimensions.
- Available tools for the simulated activity.
- Step instructions and safety reminders.
- Progress indicator.

### Measurement Screen
- Component name.
- Required length, width, and thickness where applicable.
- Input field and unit (mm).
- Submit button.
- Clear validation and retry messages.

### Results Screen
- Completed learning activities.
- Accuracy and task completion.
- Mistakes and retries.
- Material usage summary.
- Learning feedback.

## 9. Input Validation and Error Handling

Measurement input must be validated before it is used or the player can proceed.

| Input | Expected Behaviour |
|---|---|
| Correct positive number (e.g. 450) | Accept when it matches the required value |
| Incorrect positive number (e.g. 45) | Explain the required measurement and allow retry |
| Letters (e.g. abc) | Reject and request a number in millimetres |
| Negative number (e.g. -450) | Reject and explain that a measurement cannot be negative |
| Empty input | Request a measurement |
| Extremely large value | Reject values outside the allowed range for the selected component |
| Missing component data | Stop that activity and show that the job specification is incomplete |

Example messages:

- **Non-numeric:** "Invalid input. Please enter a number in millimetres."
- **Negative:** "Measurement cannot be negative. Please enter a valid positive value."
- **Empty:** "Measurement required. Please enter a value."
- **Incorrect:** "Incorrect measurement. The required length is 450 mm. Please try again."
- **Missing data:** "This component's specifications are incomplete. Please ask the supervisor to review the job."

The allowed measurement range and any acceptable tolerance must be defined with the client. The game must not silently accept invalid, missing, or out-of-range data.

## 10. Scoring and Progression

Players receive feedback based on:

- Correct material identification and selection.
- Correct interpretation of the job specification.
- Measurement accuracy.
- Following the guided cutting sequence.
- Correct assembly order.
- Completion of finishing activities.
- Recognition of workshop safety practices.

Players can retry learning activities. The scoring system should reward understanding and accuracy rather than speed alone. Any measurement tolerance or scoring weights require mentor/client approval.

## 11. Visual and Audio Direction

### Visual Style

The proposed direction is a clear, realistic 3D workshop with:
- Workbenches and material storage.
- Clearly labelled wood samples and stock.
- Measuring tools and simulated hand tools.
- Furniture components and assembly areas.
- Clearly marked safety equipment.
- Readable order, stock, and progress interfaces.

### Audio

Potential audio includes workshop ambience, interface feedback, simulated tool sounds, and short instructional voice or text prompts. Audio should support learning and must not replace important written instructions.

## 12. Initial Project Scope

The first playable version is proposed to include:
- One virtual workshop.
- One wooden chair order.
- A simple order specification and component cut list.
- A small sample stock list and material-selection activity.
- A safety briefing and hazard-check activity.
- Measurement activities with input validation.
- Guided cutting and assembly interactions.
- Sanding and finishing learning activities.
- A basic quality checklist, score, and progress summary.

Advanced machinery simulation, multiplayer, multiple furniture products, live inventory integration, and real business/order management are outside the initial scope.

## 13. Design-Stage Performance and Security Considerations

These are requirements to verify during implementation; they are not claims that a game build has already been profiled or security-tested.

### Performance
- Keep the first version limited to one workshop and one chair project.
- Use appropriately sized textures and meshes, level-of-detail settings, and collision complexity for the target hardware.
- Avoid unnecessary per-frame processing for static order, stock, and instruction data.
- Load only the assets needed for the current workshop activity where practical.
- Agree on target hardware and a frame-rate/memory budget with the mentor before implementation, then record profiling results on that hardware.

### Security and Data Integrity
- Validate all player-entered measurements and selections before using them.
- Check required fields and valid ranges in furniture and stock records; do not continue with incomplete data.
- Treat displayed order and stock data as read-only in the learning prototype unless editing is explicitly required.
- Do not include passwords, API keys, personal customer information, or other secrets in the repository or game build.
- If saving progress is added, store only the minimum learning data required and validate loaded data before using it.
- Do not connect to a real inventory, customer database, or payment system in the initial prototype.

## 14. Assumptions Requiring Confirmation

The original project brief does not specify:
- Target age group and educational level.
- Approved woodworking curriculum and safety instructions.
- Official WoodCraft product designs and component dimensions.
- Real wood types, stock sizes, quantities, prices, and waste allowances.
- Required platform and minimum hardware.
- Client branding, visual references, or accessibility requirements.
- Measurement tolerances and assessment criteria.

The proposed beginner audience, Unreal Engine 5, 3D workshop, chair project, sample data, and performance targets are design assumptions. The mentor/client should confirm them before implementation. Real workshop safety procedures must be reviewed by a qualified person.

---

**Prepared by:** Hashir Ahmed  
**Project:** Educational Game for WoodCraft Furniture  
**Deliverable:** Task 2 – Design
