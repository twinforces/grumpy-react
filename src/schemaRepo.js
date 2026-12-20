/** Catalog of schema objects: list GET + field map + optional Command.
 * Search / inspector / edit all read this. Widgets do not invent types.
 */

const repo = new Map();

export function clearSchemas() {
  repo.clear();
}

export function registerSchema(spec) {
  if (!spec || typeof spec.name !== "string" || !spec.name) {
    throw new Error("schema needs a name");
  }
  if (!spec.request) {
    throw new Error(`schema '${spec.name}' needs a request name`);
  }
  if (repo.has(spec.name)) {
    throw new Error(`Repository has already registered a key with '${spec.name}'`);
  }
  repo.set(spec.name, spec);
}

export function getSchema(name) {
  const spec = repo.get(name);
  if (!spec) {
    throw new Error(`Could not find schema in repo for key: '${name}'`);
  }
  return spec;
}

export function listSchemas() {
  return [...repo.values()];
}
