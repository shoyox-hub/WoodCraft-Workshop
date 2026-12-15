const test = require("node:test");
const assert = require("node:assert/strict");
const levels = require("../Prototype/Levels/levels.js");

test("Level 1 accepts the WC-001 Pine board and panel stock", () => {
  const result = levels.validateStockSelection("ST-P01", "ST-P02", levels.STOCK);
  assert.equal(result.valid, true);
});

test("Level 1 rejects missing stock selection", () => {
  const result = levels.validateStockSelection("", "ST-P02", levels.STOCK);
  assert.equal(result.valid, false);
  assert.match(result.message, /Select both/);
});

test("Stock validation rejects duplicate stock IDs", () => {
  const duplicate = [...levels.STOCK, { ...levels.STOCK[0] }];
  const result = levels.validateStockRecords(duplicate);
  assert.equal(result.valid, false);
  assert.match(result.message, /Duplicate stock ID/);
});

test("Level 2 requires every safety item", () => {
  const result = levels.validateSafetyChecks({
    "eye protection": true,
    "dust mask": true,
    "hearing protection": true,
    "clear work area": true
  });
  assert.equal(result.valid, true);
});

test("Level 2 rejects an incomplete safety checklist", () => {
  const result = levels.validateSafetyChecks({ "eye protection": true });
  assert.equal(result.valid, false);
  assert.match(result.message, /Safety check incomplete/);
});

test("Level 3 accepts exact chair-leg dimensions from the Task 2 cut list", () => {
  const result = levels.validateMeasurement("legs", "450", "45", "45");
  assert.equal(result.valid, true);
});

test("Level 3 rejects empty, non-numeric, zero, negative and incorrect measurements", () => {
  for (const values of [["", "45", "45"], ["abc", "45", "45"], ["0", "45", "45"], ["-450", "45", "45"], ["451", "45", "45"]]) {
    const result = levels.validateMeasurement("legs", ...values);
    assert.equal(result.valid, false);
    assert.ok(result.message.length > 0);
  }
});

test("Level 4 blocks a cut until its component has been measured", () => {
  const result = levels.validateCut("legs", []);
  assert.equal(result.valid, false);
  assert.match(result.message, /Measure and mark/);
});

test("Level 4 allows a guided cut after measurement", () => {
  const result = levels.validateCut("legs", ["legs"]);
  assert.equal(result.valid, true);
});

test("Level 5 enforces the chair assembly sequence", () => {
  const wrong = levels.validateAssembly("seat", []);
  assert.equal(wrong.valid, false);
  assert.match(wrong.message, /Chair legs next/);
  const right = levels.validateAssembly("legs", []);
  assert.equal(right.valid, true);
});

test("Level 6 rejects finishing before sanding and a complete inspection", () => {
  const noSanding = levels.validateFinish(false, "Water-based clear coat", {});
  assert.equal(noSanding.valid, false);
  const incomplete = levels.validateFinish(true, "Water-based clear coat", { components: true });
  assert.equal(incomplete.valid, false);
});

test("Level 6 rejects an unlisted finish choice", () => {
  const result = levels.validateFinish(true, "Gloss varnish", {
    components: true, assembly: true, surface: true, finish: true
  });
  assert.equal(result.valid, false);
  assert.match(result.message, /Select one of the listed sample finishes/);
});

test("Level 6 accepts a completed finish and final inspection", () => {
  const result = levels.validateFinish(true, "Water-based clear coat", {
    components: true, assembly: true, surface: true, finish: true
  });
  assert.equal(result.valid, true);
});
