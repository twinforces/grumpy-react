# Key-value coding and typed fields

**Why:** HTML inputs yield strings. Nested objects (party catalogs, NIST `Name.Text`) should not force a handler per box. SkyControl bound a field name to an object and let a type convert.

**What:** `valueForKeyPath` / `setValueForKeyPath` / `patchKeyPath` (immutable for React state). `UIType` subclasses: string, number, enum (pick-one), boolean. Skyport getters: placeholder, subText, info title/content, right label, human `errorMessage` after blur. `KvcField` is a FormRow: required star, info toggle, help, errors.

**How:** `src/keyPath.js`, `src/uiTypes.js`, `src/KvcField.jsx`. Pass `field` from a merged model, or pass a `type` instance. Optional `action` slot (clone, poem line, whatever the host wants).
