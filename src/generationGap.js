/**
 * Generation gap: merge a generated wire-type base with a hand-written help subclass.
 * Regenerating the base must not wipe labels, placeholders, subText, or info.
 * https://en.wikipedia.org/wiki/Generation_gap_(software)
 */
export function mergeModels(generated, clerk) {
  const out = {};
  const names = new Set([
    ...Object.keys(generated || {}),
    ...Object.keys(clerk || {}),
  ]);
  for (const name of names) {
    const model = generated?.[name] || { fields: {} };
    const extra = clerk?.[name] || {};
    const fields = {};
    for (const [fname, field] of Object.entries(model.fields || {})) {
      fields[fname] = { ...field, ...(extra.fields?.[fname] || {}) };
    }
    for (const [fname, field] of Object.entries(extra.fields || {})) {
      if (!(fname in fields)) fields[fname] = { ...field };
    }
    out[name] = { ...model, ...extra, fields };
  }
  return out;
}
