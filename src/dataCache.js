/** Shared TTL cache plus request manager.
 * Duplicate dependencies in different parts of the page are zero cost:
 * later widgets reuse the value or join the in-flight GET. Distinct names
 * share one flight so a single-connection store is not a parallel pool.
 */

const store = new Map();
const inflight = new Map();
let flight = Promise.resolve();

const WRITE = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/** Drop TTL and in-flight GETs on any write. A GET that finishes after
 * this cannot put: load only puts when inflight still holds that promise. */
export function flushOnWrite(method) {
  const verb = String(method || "").toUpperCase();
  if (!WRITE.has(verb)) return false;
  getCache().clear();
  return true;
}

export function cacheKey(name, params = {}, actor = "") {
  const keys = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k] ?? ""}`);
  return `${actor}|${name}|${keys.join("&")}`;
}

function enqueue(work) {
  const run = flight.then(work, work);
  flight = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export function getCache() {
  return {
    get(key) {
      const hit = store.get(key);
      return hit ? hit.value : undefined;
    },
    age(key) {
      const hit = store.get(key);
      return hit ? Date.now() - hit.at : Infinity;
    },
    stale(key, ttlMs) {
      return this.age(key) > ttlMs;
    },
    put(key, value) {
      store.set(key, { value, at: Date.now() });
    },
    load(key, fetcher, ttlMs = 30_000) {
      const hit = this.get(key);
      if (hit !== undefined && !this.stale(key, ttlMs)) {
        return Promise.resolve(hit);
      }
      const pending = inflight.get(key);
      if (pending) return pending;
      const p = enqueue(async () => {
        const again = this.get(key);
        if (again !== undefined && !this.stale(key, ttlMs)) return again;
        const value = await fetcher();
        if (inflight.get(key) === p) this.put(key, value);
        return value;
      }).finally(() => {
        if (inflight.get(key) === p) inflight.delete(key);
      });
      inflight.set(key, p);
      return p;
    },
    invalidate(name) {
      for (const k of [...store.keys()]) {
        if (k.includes(`|${name}|`)) store.delete(k);
      }
      for (const k of [...inflight.keys()]) {
        if (k.includes(`|${name}|`)) inflight.delete(k);
      }
    },
    clear() {
      store.clear();
      inflight.clear();
    },
  };
}
