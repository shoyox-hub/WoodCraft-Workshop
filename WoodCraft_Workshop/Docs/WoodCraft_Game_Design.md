# WoodCraft Workshop
## Game Design Document (GDD)

**Project:** Educational Game for WoodCraft Furniture  
**Developer:** Hashir Ahmed  
**Task:** 2 – Design  
**Version:** 1.1  
**Engine:** Unreal Engine 5 (proposed)

---

## 1. Game Overview

WoodCraft Workshop is a proposed educational 3D game designed to teach beginners the fundamentals of woodworking and furniture manufacturing.

Players enter a virtual woodworking workshop and complete learning activities involving material selection, measuring, cutting, assembling, finishing wooden furniture, and recognizing workshop hazards.

The first learning project focuses on manufacturing a simple wooden chair.

## 2. Game Objectives

The game aims to help players:

- Identify common types of wood.
- Understand furniture measurements.
- Learn basic wood-cutting procedures.
- Understand furniture assembly.
- Learn surface sanding and finishing.
- Recognize basic workshop safety practices.

These objectives are based on the six learning goals established in Task 1.

## 3. Target Audience

**Proposed audience:** Beginners with little or no woodworking experience.

The game will use simple instructions, visual demonstrations, and interactive activities to make woodworking easier to understand.

The final age group and educational requirements require confirmation from the mentor or client.

## 4. Game Concept and First Two Minutes

The player starts inside a virtual woodworking workshop.

### Gameplay sequence

**00:00–00:30 – Workshop Introduction**

The player enters the workshop and receives a short introduction explaining the environment and available activities.

**00:30–01:00 – Furniture Order**

A furniture order appears on screen requesting a wooden chair.

The order displays:
- Furniture name.
- Required wood type.
- Component dimensions.
- Required quantities.
- Estimated material cost.

**01:00–01:30 – Material Selection**

The player inspects available wood materials and selects the required material.

**01:30–02:00 – Measuring Activity**

The player approaches the workbench, selects a wooden component, and enters its measurement.

The game checks the measurement and provides feedback.

## 5. Sample Furniture Data

The following data is illustrative and intended for the prototype. It is not official WoodCraft Furniture manufacturing or pricing data.

### Wooden Chair Order

| Component | Wood Type | Dimensions | Quantity | Unit Price |
|---|---|---|---:|---:|
| Chair legs | Pine | 450 mm | 4 | PKR 300 |
| Chair seat | Pine | 420 × 420 mm | 1 | PKR 1,200 |
| Back supports | Pine | 400 mm | 2 | PKR 250 |
| Cross supports | Pine | 350 mm | 2 | PKR 200 |

### Estimated Material Cost

- Chair legs: PKR 1,200
- Chair seat: PKR 1,200
- Back supports: PKR 500
- Cross supports: PKR 400

**Total illustrative material cost: PKR 3,300**

The data will be used to populate furniture orders, material-selection screens, and measurement activities. It must be confirmed or replaced with client-approved data before production use.

## 6. Gameplay Flow

The main gameplay loop follows these stages:

1. Receive a furniture order.
2. Review the required specifications.
3. Identify and select the correct wood.
4. Review relevant workshop safety instructions.
5. Measure the required components.
6. Perform a guided cutting activity.
7. Assemble the furniture.
8. Complete sanding and finishing.
9. Receive a final score and learning feedback.

Each activity corresponds to one or more learning goals from Task 1.

## 7. User Interface Design

The game will use a simple and readable interface.

### Main Menu
- Start Game
- Learning Activities
- Instructions
- Settings
- Exit

### Workshop Interface
- Current furniture order.
- Required materials.
- Available tools.
- Task instructions.
- Progress indicator.
- Access to relevant safety reminders.

### Measurement Interface
- Component name.
- Required dimensions.
- Measurement input.
- Measurement unit (mm).
- Submit button.
- Validation messages.

### Results Interface
- Completed activities.
- Accuracy score.
- Mistakes made.
- Learning feedback.
- Continue button.

## 8. Input Validation and Error Handling

Measurement input must be validated before the player can continue.

| Input | Expected Behaviour |
|---|---|
| 450 | Accepted if 450 mm is required |
| 45 | Show incorrect measurement message |
| abc | Reject non-numeric input |
| -450 | Reject negative measurement |
| Empty | Request a measurement |

### Error Messages

**Non-numeric input:**

"Invalid input. Please enter a number in millimetres."

**Negative input:**

"Measurement cannot be negative. Please enter a valid positive value."

**Empty input:**

"Measurement required. Please enter a value."

**Incorrect measurement:**

"Incorrect measurement. The required length is 450 mm. Please try again."

Invalid inputs must not crash the game or allow the player to bypass the activity. The player should be able to correct the input and retry.

## 9. Scoring and Progression

Players will receive feedback based on their performance.

Scoring will consider:

- Correct material selection.
- Measurement accuracy.
- Correct cutting dimensions.
- Proper assembly order.
- Completion of finishing activities.
- Understanding of workshop safety.

Players can retry activities to improve their performance. The scoring system will reward accuracy and understanding rather than speed alone.

## 10. Visual and Audio Direction

### Visual Style

The proposed visual direction is a clean, realistic 3D woodworking workshop.

The environment will include:
- Wooden workbenches.
- Wood material samples.
- Measuring tools.
- Hand tools.
- Furniture components.
- Workshop storage and shelves.
- Clearly marked safety equipment and safety information.

The interface should remain simple and readable without distracting from the educational activities.

### Audio

The game may include:
- Background workshop ambience.
- Interface interaction sounds.
- Tool interaction sounds.
- Correct and incorrect feedback sounds.
- Short instructional audio where useful.

## 11. Initial Project Scope

The first playable version will focus on:

- One woodworking workshop.
- One wooden chair project.
- Material selection.
- A workshop safety briefing and basic safety-check activity.
- Measurement activities with input validation.
- Basic guided cutting and assembly interactions.
- Sanding and finishing learning activities.
- Basic scoring and progress tracking.

Advanced machinery simulation, multiplayer, and additional furniture projects are outside the initial scope.

## 12. Assumptions Requiring Confirmation

The original project brief does not specify:

- Target age group.
- Exact woodworking curriculum.
- Official WoodCraft material specifications.
- Official furniture prices.
- Required game platform.
- Client branding and visual references.

The sample furniture data and proposed gameplay should be reviewed with the mentor before implementation. Unreal Engine 5 and the 3D workshop presentation are also proposed design choices, not confirmed requirements.

---

**Prepared by:** Hashir Ahmed  
**Project:** Educational Game for WoodCraft Furniture  
**Deliverable:** Task 2 – Design
