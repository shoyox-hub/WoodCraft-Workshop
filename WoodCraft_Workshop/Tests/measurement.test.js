const test = require("node:test");
const assert = require("node:assert/strict");

const {
  checkCutFitsStock
} = require("../Prototype/MeasureAndMark/measurement.js");

test(
  "PASS: Task 2 chair-leg cut fits Task 2 Pine board stock",
  () => {
    const result = checkCutFitsStock("450", "2400");

    assert.equal(result.status, "PASS");
    assert.equal(result.remaining, 1950);
  }
);

test(
  "FAIL: cut longer than available stock is rejected",
  () => {
    const result = checkCutFitsStock("2500", "2400");

    assert.equal(result.status, "FAIL");
    assert.match(
      result.message,
      /longer than the available 2400 mm stock/
    );
  }
);

test(
  "INVALID: empty, non-numeric, zero, and negative values are rejected",
  async (t) => {
    const cases = [
      [
        "empty cut length",
        "",
        "2400",
        /Cut length is required/
      ],
      [
        "non-numeric cut length",
        "abc",
        "2400",
        /Cut length must be a number/
      ],
      [
        "zero cut length",
        "0",
        "2400",
        /Cut length must be greater than zero/
      ],
      [
        "negative cut length",
        "-450",
        "2400",
        /Cut length must be greater than zero/
      ],
      [
        "empty stock length",
        "450",
        "",
        /Stock length is required/
      ],
      [
        "non-numeric stock length",
        "450",
        "two thousand",
        /Stock length must be a number/
      ],
      [
        "zero stock length",
        "450",
        "0",
        /Stock length must be greater than zero/
      ],
      [
        "negative stock length",
        "450",
        "-2400",
        /Stock length must be greater than zero/
      ]
    ];

    for (const [name, cut, stock, expected] of cases) {
      await t.test(name, () => {
        const result = checkCutFitsStock(cut, stock);

        assert.equal(result.status, "INVALID");
        assert.match(result.message, expected);
      });
    }
  }
);
