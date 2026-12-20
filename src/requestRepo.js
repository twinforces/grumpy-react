/** Named request catalog.
 * Hosts register list GETs ahead of time. To-one fields store the name.
 * Widgets look up; they do not invent query strings in the view tree.
 */

const repo = new Map();

export function clearRequests() {
  repo.clear();
}

export function registerRequest(spec) {
  if (!spec || typeof spec.name !== "string" || !spec.name) {
    throw new Error("request needs a name");
  }
  if (repo.has(spec.name)) {
    throw new Error(`Repository has already registered a key with '${spec.name}'`);
  }
  repo.set(spec.name, spec);
}

export function getRequest(name, extra = {}) {
  const base = repo.get(name);
  if (!base) {
    throw new Error(`Could not find data request in repo for key: '${name}'`);
  }
  const { name: _ignored, ...rest } = extra || {};
  return { ...base, ...rest, name: base.name };
}

export function getRequests(list = []) {
  return (list || []).map((item) => {
    if (typeof item === "string") return getRequest(item);
    if (item && typeof item === "object" && item.name) {
      const { name, ...extra } = item;
      return getRequest(name, extra);
    }
    const keys = Object.keys(item || {});
    if (keys.length !== 1) {
      throw new Error("request list item needs a name");
    }
    return getRequest(keys[0], item[keys[0]]);
  });
}

/** Resolve a to-one field (or an explicit list) to registered specs. */
export function requestsForRelation(field, requests) {
  if (requests?.length) return getRequests(requests);
  if (field?.request) return [getRequest(field.request)];
  return [];
}
