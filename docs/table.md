# Smart tables from key paths

**Why:** “Build me a table from these paths, put a pencil on it” is the cheap CRUD that clerks actually use. The pencil must not pretend to be a database update.

**What:** `columnsFromKeyPaths` turns `["abbreviation","name"]` or `{ key, path, title, fallback }` into column defs. `DataTable` sorts, filters, and optionally shows ✎. `pickKeyPaths` copies those paths onto a plain object for the form.

**How:** `src/tableHelper.js`, `src/DataTable.jsx`. Nested display uses the path as the column key. `fallback(row)` fills when the path is missing. The host’s save is a command, a queue, or a demo `Map.set` — not this package. `onPick` plus `selectedIds` is the popup chooser; ✎ stays the working-copy pencil.
