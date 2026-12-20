import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  clearRequests,
  registerRequest,
  registerSchema,
  getSchema,
  listSchemas,
  clearSchemas,
  emptyFromFields,
  keyPathsFromFields,
} from "./index.js";

describe("schemaRepo", () => {
  it("registers a type that points at a named list GET", () => {
    clearSchemas();
    clearRequests();
    registerRequest({ name: "ListParties", idKey: "abbreviation" });
    registerSchema({
      name: "Party",
      request: "ListParties",
      command: "DefineParty",
      fields: { abbreviation: { type: "string" }, name: { type: "string" } },
    });
    assert.equal(getSchema("Party").request, "ListParties");
    assert.equal(listSchemas().length, 1);
  });

  it("throws on a duplicate schema name", () => {
    clearSchemas();
    registerSchema({ name: "Party", request: "ListParties" });
    assert.throws(
      () => registerSchema({ name: "Party", request: "ListParties" }),
      /already registered/,
    );
  });
});

describe("emptyFromFields", () => {
  it("blanks strings and numbers; booleans start false", () => {
    const empty = emptyFromFields({
      name: { type: "string" },
      vote_for: { type: "number" },
      write_in: { type: "boolean" },
      kind: { type: "enum", default: "candidate_office" },
    });
    assert.deepEqual(empty, {
      name: "",
      vote_for: "",
      write_in: false,
      kind: "candidate_office",
    });
    assert.deepEqual(keyPathsFromFields({ a: {}, b: {} }), ["a", "b"]);
  });
});
