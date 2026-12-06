(function (root) {
  "use strict";

  function parsePositiveMillimetres(rawValue, fieldName) {
    const value = String(rawValue ?? "").trim();

    if (value === "") {
      return {
        valid: false,
        message: fieldName + " is required. Please enter a value."
      };
    }

    if (!/^-?\d+(?:\.\d+)?$/.test(value)) {
      return {
        valid: false,
        message: fieldName + " must be a number in millimetres."
      };
    }

    const number = Number(value);

    if (!Number.isFinite(number) || number <= 0) {
      return {
        valid: false,
        message: fieldName + " must be greater than zero."
      };
    }

    return { valid: true, value: number };
  }

  function checkCutFitsStock(cutLength, stockLength) {
    const cut = parsePositiveMillimetres(cutLength, "Cut length");

    if (!cut.valid) {
      return { status: "INVALID", message: cut.message };
    }

    const stock = parsePositiveMillimetres(stockLength, "Stock length");

    if (!stock.valid) {
      return { status: "INVALID", message: stock.message };
    }

    if (cut.value <= stock.value) {
      return {
        status: "PASS",
        cutLength: cut.value,
        stockLength: stock.value,
        remaining: Number((stock.value - cut.value).toFixed(3)),
        message:
          "PASS: " + cut.value + " mm fits within " +
          stock.value + " mm of stock."
      };
    }

    return {
      status: "FAIL",
      cutLength: cut.value,
      stockLength: stock.value,
      message:
        "FAIL: " + cut.value + " mm is longer than the available " +
        stock.value + " mm stock."
    };
  }

  const api = {
    parsePositiveMillimetres,
    checkCutFitsStock
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  root.WoodCraftMeasurement = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
