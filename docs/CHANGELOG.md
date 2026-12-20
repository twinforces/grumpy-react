# CHANGELOG

Long-term history. What / Why / How + git hash.

## 2026-12-19 — GET-only schemas hide Edit

**What:** `SchemaBrowser` omits pencil, EditForm, and Save when the schema has no `command`. Form blank comes from fields, not `schema.empty`.

**Why:** Roll and device lists are search/inspect. Empty copy is a table string, not a model.

**How:** `inspectOnly = !schema.command`; `emptyFromFields` for New.

**Hash:** `29cec8085e6ac26d59fdbf224c0b8a782121d266`

## 2026-12-19 — Schema empty copy is host-owned

**What:** `schema.empty` is the table copy when a list has no rows.

**Why:** Vacant catalogs must not look like a broken GET.

**How:** `SchemaBrowser` empty fallback; `docs/schema.md`.

**Hash:** `a1f74fc0742e088791c8b51932cc977a7144decf`

## 2026-12-19 — Schema browser is search, inspect, edit

**What:** `registerSchema` plus `SchemaBrowser` turn a named list GET and a field map into search, inspector, and edit form.

**Why:** The engine should not be rewritten per object type.

**How:** `schemaRepo.js`; `SchemaBrowser.jsx`; Catalog demo picker.

**Hash:** `9135a785c3c231e25ee807ab6481b5c05b7d9e37`

## 2026-12-19 — Flush the TTL cache on write

**What:** `flushOnWrite` on POST/PUT/PATCH/DELETE clears TTL and in-flight GETs. GET is a no-op. A GET that finishes after the flush does not put.

**Why:** A 30-second list after a Command is a lie. QueryGate does not need a flush event.

**How:** `src/dataCache.js`; tests; demo `saveParty` / `savePrecinct`.

**Hash:** `5994a621d1fb81b2e440bc2248bf9005d493191d`

## 2026-12-19 — Edit form is the inspector with fields

**What:** `EditForm` uses the same key list and label map as VerticalTable. Value cells are `KvcField`, or `RelationPopup` when the field has a request name.

**Why:** Table, inspector, and form are one engine. The form is a working copy, not a ledger write.

**How:** `src/EditForm.jsx`; `KvcField` `showLabel`; Catalog demo.

**Hash:** `be68fdfa9d00605574cae2726b143f0242efed16`

## 2026-12-19 — Vertical inspector from the same key list

**What:** `VerticalTable` / `Inspector` turn a key-path list on its side for one object. `labelForKeyPath` is title, then `field.label`, then the key.

**Why:** An id query plus keys is an instant inspector. Labels must not be guessed from camelCase.

**How:** `tableHelper.js`; `VerticalTable.jsx`; `Inspector.jsx`; Layout demo.

**Hash:** `9f48b64cf2e752ec9ea02fad0cf378b045442386`

## 2026-12-19 — Named request catalog for to-one fields

**What:** Hosts register list GETs by name. A to-one field stores that name. RelationPopup looks it up and QueryGate wraps.

**Why:** Query names belong in a catalog ahead of time, not invented in every popup.

**How:** `src/requestRepo.js`; `requestsForRelation`; demo registers ListParties / ListPrecincts.

**Hash:** `7d87a1db7d78c1149fba193fcc734817e48f38ee`

## 2026-12-19 — Duplicate page needs are zero cost

**What:** Spell that TTL / in-flight hits make a second copy of a dependency free, so widgets plug in without a parent threading lists.

**Why:** Otherwise desks hoist arrays and the UI stops being composable.

**How:** `docs/query.md`; CHOICES; `dataCache.js` / QueryGate comments.

**Hash:** `12452069d5e1602eba416f23660592e7ea67538a`

## 2026-12-19 — QueryGate turns the view tree into data needs

**What:** Spell the implication: wrapping a widget in QueryGate maps UI layout onto a data dependency tree. `cache.load` coalesces that tree.

**Why:** Treating QueryGate as a spinner (or fetching on click) hides why the wrap belongs on the popup, not inside the dialog.

**How:** `docs/query.md`; CHOICES; QueryGate / useQuery / RelationPopup comments; README.

**Hash:** `026ee2b091870bce99353b66babec3f149194d9e`

## 2026-12-19 — QueryGate wraps popups through the request manager

**What:** `useQuery` / `useQueries` always `cache.load`. `QueryGate` wraps the whole relation popup (closed summary and overlay). `refetch` is the React invalidate.

**Why:** A cache peek inside an open dialog does not update the field. List GETs beside the wrapper duplicate the flight.

**How:** `RelationPopup` wraps with `QueryGate`; `useQuery.js`; Layout demo; docs.

**Hash:** `b9706cd829abe3c5bd695e3852110898ffcfb40f`

## 2026-12-19 — Cache load is the request manager

**What:** `getCache().load` coalesces the same key and flies distinct names one after another. `useQuery` / `useQueries` call `load`; they do not retry or serialize themselves.

**Why:** Parallel list GETs against one DuckDB connection showed up as 401/500 flashes. That belongs in the cache, not in each desk.

**How:** `dataCache.js` in-flight map plus single-flight queue; `useQuery.js`; tests for join and serial names.

**Hash:** `2f1e00df0fc76ce3bb3b6e8ef1b1cc7f59a6eabd`

## 2026-12-19 — List GETs run one at a time

**What:** `useQueries` fetches missing lists sequentially and retries once. No actor means wait.

**Why:** Three parallel GETs against one DuckDB connection showed up as 401/500 flashes on Create.

**How:** `src/useQuery.js` loop instead of `Promise.all`.

**Hash:** `65816376c6b4711b4652042798a7ec1d9eea4121`

## 2026-12-19 — Relation popup writes catalog ids

**What:** Overlay picker: DataTable in a dialog, click a row, write `@id` (or a list of ids). QueryGate inside the overlay reuses the TTL list cache.

**Why:** To-one is a pointer, not a typed string and not a 200-row native select.

**How:** `RelationPopup`; `relation.js` id helpers; DataTable `onPick` / `selectedIds`; Layout demo; `npm test` relation.

**Hash:** `ae7aed0bed673a86c9eb0728e461a7699840dbc4`

## 2026-12-19 — Drop product-origin names from the public kit

**What:** Remove SkyControl and Skyport names from the public package.

**Why:** The published kit is grumpy-react. Origin names do not belong on GitHub or Pages.

**How:** README, package description, docs, comments, QueryGate, tests.

**Hash:** `fb2e719d4d27de6c4bd214aa331dc383e4a0b363`

## 2026-12-19 — Demo actually renders on Pages

**What:** Pin one React copy, stop webpack from concatenating QueryFetcherContext into a second Provider, show render errors instead of an empty `#root`.

**Why:** SRI was fine; React mounted and a child throw wiped the tree. The HTML was an empty `#root`.

**How:** Do not Terser-minify `node_modules` React (re-minifying `react-dom.production.min.js` commits an empty tree). Quote SRI attributes. Classic JSX plus CJS React aliases.

**Hash:** `418ccca5bada950f88480b7588347ec57900d6fd`

## 2026-12-19 — Webpack resolves React from the demo

**What:** Webpack `resolve.modules` starts at `demo/node_modules` so library JSX under `src/` finds React on CI.

**Why:** Pages/release builds failed: `Can't resolve 'react'` from `/src` because npm ci installs React only in `demo/`.

**How:** `demo/webpack.config.js` `resolve.modules`.

**Hash:** `62b17a71ff6c8c5a61760034734187ec07611080`

## 2026-12-19 — Webpack SRI demo on GitHub Pages

**What:** Production demo is a webpack build with Subresource Integrity (sha384). GitHub Actions deploys it to twinforces.github.io/grumpy-react and a tagged GitHub Release ships SHA256SUMS.

**Why:** Load libraries against SHA checksums (SRI). Unsigned CDN script tags are how pages get replaced under you.

**How:** `webpack-subresource-integrity`; `demo/webpack.config.js`; `.github/workflows/pages.yml` and `release.yml`.

**Hash:** `77394d062841c456dd939d90b9a413dfc23e0f02`

## 2026-12-19 — Extract form/table/cache React kit

**What:** First cut of grumpy-react: key paths, UIType, KvcField, TableHelper + pencil DataTable, TTL cache, QueryGate, generation-gap merge. Demo desks share a precinct list.

**Why:** The same form/table/cache layer is useful outside ZTE. Shipping it inside an election repo hides it.

**How:** `src/`; Vite demo with an in-memory `fetchQuery`; docs in What/Why/How.

**Hash:** `11ed26b98cdeb787749e9e65c707cc11374cee29`
