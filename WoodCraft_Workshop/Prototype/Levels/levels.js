(function (root) {
  "use strict";

  const STOCK = [
    { id: "ST-P01", wood: "Pine", description: "Board, 2400 mm long", quantity: 4, unitCost: 500 },
    { id: "ST-P02", wood: "Pine", description: "Panel, 1200 × 600 × 20 mm", quantity: 1, unitCost: 1300 }
  ];

  const COMPONENTS = [
    { id: "legs", name: "Chair legs", length: 450, width: 45, thickness: 45, quantity: 4 },
    { id: "seat", name: "Seat panel", length: 420, width: 420, thickness: 20, quantity: 1 },
    { id: "back", name: "Back supports", length: 400, width: 40, thickness: 20, quantity: 2 },
    { id: "cross", name: "Cross supports", length: 350, width: 40, thickness: 20, quantity: 2 }
  ];

  const ASSEMBLY_ORDER = ["legs", "cross", "seat", "back"];
  const SAFETY_ITEMS = ["eye protection", "dust mask", "hearing protection", "clear work area"];

  function validateStockRecords(records) {
    if (!Array.isArray(records) || records.length === 0) {
      return { valid: false, message: "Stock data is missing. The order cannot continue." };
    }
    const ids = new Set();
    for (const record of records) {
      if (!record || !record.id || !record.wood || !record.description ||
          !Number.isFinite(record.quantity) || !Number.isInteger(record.quantity) ||
          record.quantity < 0 || !Number.isFinite(record.unitCost) || record.unitCost < 0) {
        return { valid: false, message: "A stock record is incomplete or invalid. Check the stock list before continuing." };
      }
      if (ids.has(record.id)) {
        return { valid: false, message: "Duplicate stock ID " + record.id + ". The order cannot continue." };
      }
      ids.add(record.id);
    }
    return { valid: true, message: "Stock records are valid." };
  }

  function validateStockSelection(boardId, panelId, records) {
    const dataCheck = validateStockRecords(records);
    if (!dataCheck.valid) return { valid: false, message: dataCheck.message };
    const board = records.find((item) => item.id === boardId);
    const panel = records.find((item) => item.id === panelId);
    if (!board || !panel) return { valid: false, message: "Select both the required Pine board and Pine panel stock records." };
    if (board.id !== "ST-P01" || panel.id !== "ST-P02") {
      return { valid: false, message: "Choose ST-P01 for the Pine board and ST-P02 for the Pine panel." };
    }
    if (board.wood !== "Pine" || panel.wood !== "Pine") {
      return { valid: false, message: "WC-001 specifies Pine. Choose Pine stock for both the board and panel." };
    }
    if (board.quantity < 1 || panel.quantity < 1) {
      return { valid: false, message: "The selected Pine stock is unavailable. Review the available quantity." };
    }
    return { valid: true, message: "Stock confirmed: ST-P01 Pine boards and ST-P02 Pine panel are available." };
  }

  function validateSafetyChecks(checks) {
    if (!checks || typeof checks !== "object") {
      return { valid: false, message: "Complete the safety checklist before continuing." };
    }
    const missing = SAFETY_ITEMS.filter((item) => checks[item] !== true);
    if (missing.length) {
      return { valid: false, message: "Safety check incomplete. Confirm: " + missing.join(", ") + "." };
    }
    return { valid: true, message: "Safety checklist complete. The simulated tool activity is unlocked." };
  }

  function validateMeasurement(componentId, length, width, thickness) {
    const component = COMPONENTS.find((item) => item.id === componentId);
    if (!component) return { valid: false, message: "Select a valid chair component from the cut list." };
    const fields = [
      ["length", length, component.length],
      ["width", width, component.width],
      ["thickness", thickness, component.thickness]
    ];
    for (const [name, raw, expected] of fields) {
      const value = String(raw ?? "").trim();
      if (!value) return { valid: false, message: name[0].toUpperCase() + name.slice(1) + " measurement is required." };
      if (!/^[0-9]+(?:\.[0-9]+)?$/.test(value) || !Number.isFinite(Number(value))) {
        return { valid: false, message: name[0].toUpperCase() + name.slice(1) + " must be a positive number in millimetres." };
      }
      if (Number(value) <= 0) return { valid: false, message: name[0].toUpperCase() + name.slice(1) + " must be greater than zero." };
      if (Number(value) !== expected) {
        return { valid: false, message: "Incorrect " + name + ". The cut list requires " + expected + " mm for " + component.name + "." };
      }
    }
    return { valid: true, message: component.name + " measurements accepted: " + component.length + " × " + component.width + " × " + component.thickness + " mm." };
  }

  function validateCut(componentId, measuredIds) {
    if (!COMPONENTS.some((item) => item.id === componentId)) {
      return { valid: false, message: "Select a valid component from the cut list." };
    }
    if (!Array.isArray(measuredIds) || !measuredIds.includes(componentId)) {
      return { valid: false, message: "Measure and mark this component before preparing its simulated cut." };
    }
    return { valid: true, message: "Component is ready for the guided cut activity." };
  }

  function validateAssembly(nextComponentId, placedIds) {
    const placed = Array.isArray(placedIds) ? placedIds : [];
    const expected = ASSEMBLY_ORDER[placed.length];
    if (!expected) return { valid: false, complete: true, message: "All chair component groups are assembled." };
    if (nextComponentId !== expected) {
      const component = COMPONENTS.find((item) => item.id === expected);
      return { valid: false, message: "Place " + component.name + " next to follow the assembly sequence." };
    }
    return { valid: true, complete: placed.length + 1 === ASSEMBLY_ORDER.length, message: COMPONENTS.find((item) => item.id === expected).name + " placed in the correct sequence." };
  }

  function validateFinish(sandingComplete, finishType, inspection) {
    if (sandingComplete !== true) return { valid: false, message: "Complete the simulated sanding coverage before choosing a finish." };
    if (!["Water-based clear coat", "Natural oil finish"].includes(finishType)) {
      return { valid: false, message: "Select one of the listed sample finishes." };
    }
    const required = ["components", "assembly", "surface", "finish"];
    const missing = required.filter((item) => !inspection || inspection[item] !== true);
    if (missing.length) return { valid: false, message: "Final inspection incomplete. Check: " + missing.join(", ") + "." };
    return { valid: true, message: "Final inspection passed. WC-001 sample chair job is complete." };
  }

  const api = { STOCK, COMPONENTS, ASSEMBLY_ORDER, SAFETY_ITEMS, validateStockRecords, validateStockSelection, validateSafetyChecks, validateMeasurement, validateCut, validateAssembly, validateFinish };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.WoodCraftLevels = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
