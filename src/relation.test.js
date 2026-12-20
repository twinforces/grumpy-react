import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  idsFromValue,
  toggleId,
  writeValue,
  labelsForIds,
  defaultRowLabel,
} from "./relation.js";

describe("relation pick", () => {
  it("normalizes a to-one string and a to-many array", () => {
    assert.deepEqual(idsFromValue(""), []);
    assert.deepEqual(idsFromValue("p1"), ["p1"]);
    assert.deepEqual(idsFromValue(["DEM", "REP"]), ["DEM", "REP"]);
  });

  it("to-one replace; to-many toggle", () => {
    assert.deepEqual(toggleId(["p1"], "p2", false), ["p2"]);
    assert.deepEqual(toggleId(["DEM"], "REP", true), ["DEM", "REP"]);
    assert.deepEqual(toggleId(["DEM", "REP"], "DEM", true), ["REP"]);
  });

  it("writes a string or an array", () => {
    assert.equal(writeValue(["p1"], false), "p1");
    assert.equal(writeValue([], false), "");
    assert.deepEqual(writeValue(["DEM", "REP"], true), ["DEM", "REP"]);
  });

  it("labels from rows; unknown ids stay as the id", () => {
    const rows = [
      { id: "p-dunes", Name: { Text: [{ Value: "Dunes City" }] } },
      { id: "DEM", abbreviation: "DEM", name: "Democratic" },
    ];
    assert.equal(defaultRowLabel(rows[0]), "Dunes City");
    assert.deepEqual(labelsForIds(rows, ["p-dunes", "missing"]), [
      "Dunes City",
      "missing",
    ]);
  });
});
