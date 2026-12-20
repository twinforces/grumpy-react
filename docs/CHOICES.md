# Choices

What this package picked, why, and what it refused.

| Choice | Why | Refused |
|---|---|---|
| **Key paths, not handlers** | One `setModel(patchKeyPath(model, path, value))` instead of `handleFooChange` per box. Nested NIST-style trees (`Name.Text.@0.Value`) are normal. | A form library that flattens every object into `_` keys |
| **Labels from clerk fields** | `labelForKeyPath`: explicit path `title`, then generation-gap `field.label`, then the key. Same map for wide tables and vertical inspectors. | Title-casing `ElectionDistrictId`; a second label dictionary |
| **UIType owns HTML strings** | The DOM is always a string. Format, validate, sort, and error copy live on the type (`KvcField`). | A second validation dialect in the widget |
| **TableHelper + pencil = working copy** | The same key list is a wide table, a vertical inspector, or an edit form. ✎ copies onto the working copy. The host decides save vs queue vs discard. | SQL `UPDATE` or hard-delete behind the pencil; a second form schema |
| **Schema browser** | Register the object once. Search, inspect, and edit share that registration. | A custom desk per NIST type |
| **QueryGate + TTL cache** | The wrapper turns the view tree (UI layout) into a data dependency tree (what each widget needs). Duplicate needs on the page are zero cost, so widgets are pluggable and do not take arrays from a parent. Wrap the popup, not the click. | Fetch lists beside the wrapper; QueryGate only inside an open dialog; hoist lists to a page store so the UI can compose |
| **Flush cache on write** | POST/PUT/PATCH/DELETE drop TTL and in-flight GETs. A late GET must not put. QueryGate does not subscribe. | Serving a 30s list after a Command; notifying every wrapper on flush |
| **Inject `fetchQuery`** | The package is not your HTTP layer. CQRS, REST, or a demo Map all work. | Baking `/queries/` into the library |
| **Named request catalog** | Every to-one relationship gets a request name ahead of time. The field stores the name; QueryGate looks it up. | Inventing `{ name: "List…" }` in every popup; a parent threading row arrays |
| **Generation gap** | Regen from OpenAPI/protobuf overwrites wire types. Labels, placeholders, subText, and info live in a subclass. | Hand-edit generated files; mix help into the generator |
| **Source JSX, peer React** | Hosts compile the widgets (Vite in ZTE, webpack for this demo). | A second CSS-in-JS runtime; election-specific models |
| **Subresource Integrity (SRI)** | Pin CDN/library bytes with SHA checksums. Webpack `webpack-subresource-integrity` writes `integrity="sha384-…"` so a swapped file on Pages does not run. | Unsigned unpkg/jsDelivr tags; “just trust GitHub Pages” |
| **Webpack for the public demo** | `webpack-subresource-integrity` writes the hashes. GitHub release ships SHA256SUMS. | Vite-only Pages output without integrity attributes |

This is not an election product. ZTE clerk models stay in ZTE.
