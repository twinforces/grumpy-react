# Relation popups

**Why:** A to-one pointer is an id, not a typed string box and not a 200-row `<select>`. Clerks need to search a catalog, see columns, and write `@id` (or a list of ids) onto the form. Existence of that id is still a server check.

**What:** `RelationPopup` opens an overlay (`role="dialog"`). The table inside is `DataTable`. Click a row to write `row[idKey]`. `multiple` toggles until Done. `QueryGate` wraps the whole control so a layout field is also a data dependency: list GETs go through the request manager and the closed summary re-renders. Host-supplied `rows` are drafts that are not on the ledger yet.

**How:** `src/RelationPopup.jsx`, `src/relation.js`, `src/requestRepo.js`. Put `request: "ListReportingUnits"` on the to-one field when the host registers that name. `extractRows` / `idKey` / `keyPaths` live on the registered spec. Host-supplied `rows` are drafts. Clear is optional. This package does not fetch by id and does not prove the row exists.
