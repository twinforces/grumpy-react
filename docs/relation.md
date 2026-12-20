# Relation popups

**Why:** A to-one pointer is an id, not a typed string box and not a 200-row `<select>`. Clerks need to search a catalog, see columns, and write `@id` (or a list of ids) onto the form. Existence of that id is still a server check.

**What:** `RelationPopup` opens an overlay (`role="dialog"`). The table inside is `DataTable`. Click a row to write `row[idKey]`. `multiple` toggles until Done. Optional `QueryGate` `requests` so the overlay reuses the TTL list cache. Host-supplied `rows` cover drafts that are not on the ledger yet.

**How:** `src/RelationPopup.jsx`, `src/relation.js`. Pass `value` / `onChange` like any field. `extractRows(data)` maps a query payload onto rows when `requests` is set. `idKey` defaults to `id` (party abbreviations can be the key). Clear is optional. This package does not fetch by id and does not prove the row exists.
