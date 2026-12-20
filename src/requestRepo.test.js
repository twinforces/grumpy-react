import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  clearRequests,
  registerRequest,
  getRequest,
  getRequests,
  requestsForRelation,
} from "./requestRepo.js";

describe("requestRepo", () => {
  beforeEach(() => {
    clearRequests();
  });

  it("looks up a registered name", () => {
    registerRequest({
      name: "ListParties",
      idKey: "abbreviation",
      extractRows: (body) => body.parties || [],
    });
    const spec = getRequest("ListParties");
    assert.equal(spec.name, "ListParties");
    assert.equal(spec.idKey, "abbreviation");
    assert.deepEqual(spec.extractRows({ parties: [{ abbreviation: "DEM" }] }), [
      { abbreviation: "DEM" },
    ]);
  });

  it("merges extra config but keeps the registered name", () => {
    registerRequest({ name: "ListParties", params: {} });
    const spec = getRequest("ListParties", {
      name: "hijack",
      params: { precinct: "p1" },
    });
    assert.equal(spec.name, "ListParties");
    assert.equal(spec.params.precinct, "p1");
  });

  it("throws on an unknown name", () => {
    assert.throws(() => getRequest("ListGhosts"), /Could not find data request/);
  });

  it("throws if the same name is registered twice", () => {
    registerRequest({ name: "ListParties" });
    assert.throws(() => registerRequest({ name: "ListParties" }), /already registered/);
  });

  it("expands a list of names and one-key maps", () => {
    registerRequest({ name: "ListParties" });
    registerRequest({ name: "ListPrecincts" });
    const specs = getRequests([
      "ListParties",
      { ListPrecincts: { params: { type: "precinct" } } },
    ]);
    assert.equal(specs[0].name, "ListParties");
    assert.equal(specs[1].name, "ListPrecincts");
    assert.equal(specs[1].params.type, "precinct");
  });

  it("reads the request name off a to-one field", () => {
    registerRequest({ name: "ListReportingUnits", idKey: "id" });
    const specs = requestsForRelation({ request: "ListReportingUnits" });
    assert.equal(specs[0].name, "ListReportingUnits");
    assert.equal(specs[0].idKey, "id");
  });
});
