import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { mergeModels } from "./generationGap.js";

describe("generation gap", () => {
  it("keeps clerk help when the generated base is only types", () => {
    const base = {
      DefineParty: { fields: { abbreviation: { type: "string", required: true } } },
    };
    const clerk = {
      DefineParty: {
        fields: {
          abbreviation: { label: "abbreviation", placeholder: "DEM", subText: "id" },
        },
      },
    };
    const merged = mergeModels(base, clerk);
    assert.equal(merged.DefineParty.fields.abbreviation.type, "string");
    assert.equal(merged.DefineParty.fields.abbreviation.required, true);
    assert.equal(merged.DefineParty.fields.abbreviation.placeholder, "DEM");
    assert.equal(merged.DefineParty.fields.abbreviation.subText, "id");
  });
});
