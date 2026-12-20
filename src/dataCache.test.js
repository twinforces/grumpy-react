import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { cacheKey, flushOnWrite, getCache } from "./dataCache.js";

describe("dataCache", () => {
  it("shares a TTL entry across widgets", () => {
    const cache = getCache();
    cache.clear();
    const key = cacheKey("ListParties", {}, "gov");
    cache.put(key, { parties: [{ abbreviation: "DEM" }] });
    assert.equal(cache.get(key).parties[0].abbreviation, "DEM");
    assert.equal(cache.stale(key, 30_000), false);
    cache.invalidate("ListParties");
    assert.equal(cache.get(key), undefined);
  });

  it("joins an in-flight GET for the same key", async () => {
    const cache = getCache();
    cache.clear();
    const key = cacheKey("ListParties", {}, "gov");
    let calls = 0;
    let release;
    const gate = new Promise((r) => {
      release = r;
    });
    const fetcher = async () => {
      calls += 1;
      await gate;
      return { parties: [{ abbreviation: "DEM" }] };
    };
    const a = cache.load(key, fetcher);
    const b = cache.load(key, fetcher);
    release();
    const [left, right] = await Promise.all([a, b]);
    assert.equal(calls, 1);
    assert.equal(left.parties[0].abbreviation, "DEM");
    assert.equal(right.parties[0].abbreviation, "DEM");
  });

  it("flies distinct names one after another", async () => {
    const cache = getCache();
    cache.clear();
    const order = [];
    let releaseParties;
    const partiesGate = new Promise((r) => {
      releaseParties = r;
    });
    const parties = cache.load(cacheKey("ListParties", {}, "gov"), async () => {
      order.push("parties-start");
      await partiesGate;
      order.push("parties-end");
      return { parties: [] };
    });
    const contests = cache.load(cacheKey("ListContests", {}, "gov"), async () => {
      order.push("contests");
      return { contests: [] };
    });
    await Promise.resolve();
    assert.deepEqual(order, ["parties-start"]);
    releaseParties();
    await Promise.all([parties, contests]);
    assert.deepEqual(order, ["parties-start", "parties-end", "contests"]);
  });

  it("flushOnWrite is a no-op on GET", () => {
    const cache = getCache();
    cache.clear();
    const key = cacheKey("ListParties", {}, "gov");
    cache.put(key, { parties: [{ abbreviation: "DEM" }] });
    assert.equal(flushOnWrite("GET"), false);
    assert.equal(cache.get(key).parties[0].abbreviation, "DEM");
  });

  it("POST/PUT drop the store so a late GET cannot put", async () => {
    const cache = getCache();
    cache.clear();
    const key = cacheKey("ListParties", {}, "gov");
    cache.put(key, { parties: [{ abbreviation: "OLD" }] });
    assert.equal(flushOnWrite("POST"), true);
    assert.equal(cache.get(key), undefined);
    let release;
    const gate = new Promise((r) => {
      release = r;
    });
    const pending = cache.load(key, async () => {
      await gate;
      return { parties: [{ abbreviation: "STALE" }] };
    });
    assert.equal(flushOnWrite("PUT"), true);
    release();
    const value = await pending;
    assert.equal(value.parties[0].abbreviation, "STALE");
    assert.equal(cache.get(key), undefined);
  });
});
