# Choices

What this package picked, why, and what it refused.

| Choice | Why | Refused |
|---|---|---|
| **Key paths, not handlers** | One `setModel(patchKeyPath(model, path, value))` instead of `handleFooChange` per box. Nested NIST-style trees (`Name.Text.@0.Value`) are normal. | A form library that flattens every object into `_` keys |
| **UIType owns HTML strings** | The DOM is always a string. Format, validate, sort, and error copy live on the type (`KvcField`). | A second validation dialect in the widget |
| **TableHelper + pencil = working copy** | `keyPaths={["abbreviation","name"]}` is a table. ✎ copies those paths onto a form. The host decides save vs queue vs discard. | SQL `UPDATE` or hard-delete behind the pencil |
| **QueryGate + TTL cache** | QueryGate is the React wrapper around `cache.load`. First widget fetches (spinny). Later widgets join the flight or reuse the TTL. Wrap popups with it so the closed field re-renders. | Fetch lists beside the wrapper; QueryGate only inside an open dialog; global Redux for three arrays |
| **Inject `fetchQuery`** | The package is not your HTTP layer. CQRS, REST, or a demo Map all work. | Baking `/queries/` into the library |
| **Generation gap** | Regen from OpenAPI/protobuf overwrites wire types. Labels, placeholders, subText, and info live in a subclass. | Hand-edit generated files; mix help into the generator |
| **Source JSX, peer React** | Hosts compile the widgets (Vite in ZTE, webpack for this demo). | A second CSS-in-JS runtime; election-specific models |
| **Subresource Integrity (SRI)** | Pin CDN/library bytes with SHA checksums. Webpack `webpack-subresource-integrity` writes `integrity="sha384-…"` so a swapped file on Pages does not run. | Unsigned unpkg/jsDelivr tags; “just trust GitHub Pages” |
| **Webpack for the public demo** | `webpack-subresource-integrity` writes the hashes. GitHub release ships SHA256SUMS. | Vite-only Pages output without integrity attributes |

This is not an election product. ZTE clerk models stay in ZTE.
