/** Id lists for relation popups. Existence still belongs on the host/server. */

export function idsFromValue(value) {
  if (value == null || value === "") return [];
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  return [String(value)];
}

export function toggleId(ids, id, multiple = false) {
  const sid = String(id);
  if (!multiple) return [sid];
  return ids.includes(sid) ? ids.filter((x) => x !== sid) : [...ids, sid];
}

export function writeValue(ids, multiple = false) {
  if (multiple) return ids;
  return ids[0] || "";
}

export function defaultRowLabel(row, idKey = "id") {
  if (!row) return "";
  const nested = row.Name?.Text?.[0]?.Value;
  return (
    nested ||
    row.name ||
    row.abbreviation ||
    (row.kind && row.name ? `${row.kind} · ${row.name}` : null) ||
    row[idKey] ||
    ""
  );
}

export function labelsForIds(rows, ids, { idKey = "id", labelFor } = {}) {
  const fmt = labelFor || ((row) => defaultRowLabel(row, idKey));
  return ids.map((id) => {
    const row = (rows || []).find((r) => String(r[idKey]) === String(id));
    return row ? fmt(row) : String(id);
  });
}
