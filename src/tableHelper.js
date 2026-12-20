/**
 * A list of key paths is a typed table.
 * Pencil copies those paths onto a form model (working copy, not a SQL update).
 */
import { setValueForKeyPath, valueForKeyPath } from "./keyPath.js";

export function normalizeKeyPath(spec) {
  if (typeof spec === "string") return { key: spec, path: spec };
  return {
    key: spec.key,
    path: spec.path || spec.key,
    title: spec.title,
    field: spec.field,
    fallback: spec.fallback,
  };
}

/**
 * Key → label: explicit path title, then clerk field.label (generation gap),
 * then the key itself. We do not Title-Case camelCase or NIST FooId.
 */
export function labelForKeyPath(spec, fields = {}) {
  const { key, title, field } = normalizeKeyPath(spec);
  const f = field || fields[key];
  return title || f?.label || key;
}

/** Column defs for DataTable from key paths + optional clerk field map. */
export function columnsFromKeyPaths(keyPaths, fields = {}) {
  return (keyPaths || []).map((spec) => {
    const { key, path, field, fallback } = normalizeKeyPath(spec);
    const f = field || fields[key];
    return {
      key: path,
      title: labelForKeyPath(spec, fields),
      field: f,
      fallback,
    };
  });
}

/** One object → label/value rows for a vertical inspector. */
export function rowsFromObject(object, keyPaths, fields = {}) {
  if (object == null) return [];
  return columnsFromKeyPaths(keyPaths || [], fields).map((col) => {
    let value = valueForKeyPath(object, col.key);
    if (value == null && col.fallback) value = col.fallback(object);
    return { ...col, value };
  });
}

/** One path spec per field key, in object order. */
export function keyPathsFromFields(fields = {}) {
  return Object.keys(fields || {});
}

/** Working copy with typed blanks. Optional fields stay empty. */
export function emptyFromFields(fields = {}) {
  const out = {};
  for (const [key, field] of Object.entries(fields || {})) {
    if (field?.default !== undefined) out[key] = field.default;
    else if (field?.type === "boolean") out[key] = false;
    else if (field?.type === "number") out[key] = "";
    else out[key] = "";
  }
  return out;
}

/** Copy listed paths off a row onto a plain object (pencil → form). */
export function pickKeyPaths(row, keyPaths) {
  const out = {};
  for (const spec of keyPaths || []) {
    const { key, path } = normalizeKeyPath(spec);
    let v = valueForKeyPath(row, path);
    if (v == null && path !== key) v = valueForKeyPath(row, key);
    if (v == null && typeof spec === "object" && spec.fallback) {
      v = spec.fallback(row);
    }
    setValueForKeyPath(out, key, v);
  }
  return out;
}
