# Schema browser

**Why:** Once you have a list GET, a field map, and a key list, search / inspect / edit should not be a new desk. Clerks should not hand-build a table, a dl, and a form for each NIST type.

**What:** `registerSchema` names an object: which request, which fields, which Command. `SchemaBrowser` is search (`DataTable`), inspector (`VerticalTable` on the picked row), and `EditForm` on the same keys. Pencil copies the row onto the working copy. New blanks the form. Save is still the host. GET-only schemas omit `command`: no pencil, no Edit, no Save. `schema.empty` is table copy, never the form model.

**How:** `src/schemaRepo.js`, `src/SchemaBrowser.jsx`. Hosts register after `registerRequest`. `keyPathsFromFields` / `emptyFromFields` fill inspect and edit when the schema does not list paths. `field.multiple` on a request field is a to-many popup. GET-only schemas omit `command` and hide Save. `schema.empty` is the table copy when the list is vacant.
