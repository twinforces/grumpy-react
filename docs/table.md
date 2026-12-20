# Smart tables from key paths

**Why:** “Build me a table from these paths, put a pencil on it” is the cheap CRUD that clerks actually use. The same list of keys, one object, is an inspector. The pencil must not pretend to be a database update.

**What:** `columnsFromKeyPaths` turns `["abbreviation","name"]` or `{ key, path, title, fallback }` into column defs. `DataTable` is wide (many rows; `search` forces the filter). `VerticalTable` is tall (one object, read-only). `EditForm` is the same tall layout with `KvcField` (or `RelationPopup` when `field.request` is set). `Inspector` is QueryGate plus VerticalTable for an id-shaped GET. `SchemaBrowser` is search + inspect + edit for a registered schema. `pickKeyPaths` copies those paths onto a plain object for the form.

**How:** `src/tableHelper.js`, `src/DataTable.jsx`, `src/VerticalTable.jsx`, `src/EditForm.jsx`, `src/Inspector.jsx`. Nested display uses the path as the column key. The form binds `fieldName` to the path `key` (working copy). `fallback(row)` fills when the path is missing.

**Labels:** `labelForKeyPath` is the only map. Order is (1) explicit `title` on the path spec, (2) clerk `field.label` from the generation-gap help map, (3) the key itself. We do not split camelCase or invent English from NIST `FooId`. If the inspector looks ugly, write a label on the clerk field.

The host’s save is a command, a queue, or a demo `Map.set` — not this package. `onPick` plus `selectedIds` is the popup chooser; ✎ stays the working-copy pencil.
