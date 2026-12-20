# Generation gap

**Why:** Regenerating client models from OpenAPI, protobuf, or JSON Schema must not wipe the help text someone wrote for clerks.

**What:** `mergeModels(generated, clerk)` copies wire `type` / `required` / `values` from the generated base, then overlays labels, placeholders, subText, and info from the subclass. The generated file stays boring.

**How:** `src/generationGap.js`. Hosts own both files. ZTE’s generator writes `generatedModels.js`; `clerkModels.js` is the subclass. Other apps can use the same split with any schema dump.
