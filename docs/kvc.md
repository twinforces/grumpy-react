# Key-value coding and typed fields

**Why:** HTML inputs yield strings. Nested objects (party catalogs, NIST `Name.Text`) should not force a handler per box. Bind a field name to an object and let a type convert.

**What:** `valueForKeyPath` / `setValueForKeyPath` / `patchKeyPath` (immutable for React state). `UIType` subclasses: string, number, enum (pick-one), boolean. Help getters: placeholder, subText, info title/content, right label, human `errorMessage` after blur. `KvcField`: required star, info toggle, help, errors.

**How:** `src/keyPath.js`, `src/uiTypes.js`, `src/KvcField.jsx`. Pass `field` from a merged model, or pass a `type` instance. Optional `action` slot (clone, poem line, whatever the host wants). To-one and to-many catalog pointers use `RelationPopup`, not a typed `<select>`. Table and inspector labels use `labelForKeyPath`: path `title`, then `field.label`, then the key. No camelCase English.
