# RECENTGOALS

## GET-only schemas hide Edit (active)

**What:** No Command means search + inspector only.

**Why:** Not every schema is a Define.

**How:** `SchemaBrowser` `inspectOnly`.

**Hash:** `29cec8085e6ac26d59fdbf224c0b8a782121d266`

## Schema empty copy is host-owned (active)

**What:** Hosts set `schema.empty` for a vacant list.

**Why:** Empty is a ledger fact, not a spinner failure.

**How:** `SchemaBrowser` `empty` from the schema.

**Hash:** `a1f74fc0742e088791c8b51932cc977a7144decf`

## Schema browser is search, inspect, edit (active)

**What:** One widget for every registered schema: filterable table, vertical inspector, EditForm.

**Why:** Table + inspector + form was the remaining engine piece.

**How:** `SchemaBrowser`; `registerSchema`; demo Catalog picker.

**Hash:** `9135a785c3c231e25ee807ab6481b5c05b7d9e37`

## Flush the TTL cache on write (active)

**What:** Any POST/PUT (and PATCH/DELETE) drops the query cache and in-flight GETs.

**Why:** Writes invalidate every list. Wrappers do not subscribe; the next load misses.

**How:** `flushOnWrite`; `cache.clear` already blocks late puts.

**Hash:** `5994a621d1fb81b2e440bc2248bf9005d493191d`

## Edit form is the inspector with fields (active)

**What:** Same keys as the inspector; KvcField in the value cell.

**Why:** Enterprise engine: list, inspect, edit. Not a second form schema.

**How:** `EditForm.jsx`; pencil still `pickKeyPaths`.

**Hash:** `be68fdfa9d00605574cae2726b143f0242efed16`

## Vertical inspector from the same key list (active)

**What:** Wide table and tall inspector share `labelForKeyPath`.

**Why:** One object + keys should not need a custom dl.

**How:** `rowsFromObject`; `VerticalTable`; `Inspector` via QueryGate.

**Hash:** `9f48b64cf2e752ec9ea02fad0cf378b045442386`

## Named request catalog for to-one fields (active)

**What:** `registerRequest` / `getRequest`. To-one fields carry `request`.

**Why:** The data dependency tree should be named before the view tree is laid out.

**How:** `src/requestRepo.js`; RelationPopup; `npm test` requestRepo.

**Hash:** `7d87a1db7d78c1149fba193fcc734817e48f38ee`

## Duplicate page needs are zero cost (active)

**What:** Cache hits make the same list in two places on a page free. UI is pluggable.

**Why:** A parent list store is how composition dies.

**How:** `docs/query.md`; CHOICES; cache comment.

**Hash:** `12452069d5e1602eba416f23660592e7ea67538a`

## QueryGate turns the view tree into data needs (active)

**What:** The React wrapper transforms a view tree (UI) into a data dependency tree (needs).

**Why:** That is why you wrap the popup, not the click, and why desks do not keep a second list cache.

**How:** `docs/query.md`; QueryGate comment; CHOICES.

**Hash:** `026ee2b091870bce99353b66babec3f149194d9e`

## QueryGate wraps popups through the request manager (active)

**What:** QueryGate is the React wrapper around `cache.load`. Relation popups mount inside it so the summary re-renders.

**Why:** Fetching only when the overlay opens left ids unlabeled and bypassed the request manager.

**How:** `RelationPopup` + `useQuery` always `load`; host `requests` / `extractRows`.

**Hash:** `b9706cd829abe3c5bd695e3852110898ffcfb40f`

## Cache load is the request manager (active)

**What:** Shared TTL cache plus in-flight coalesce and a single-flight queue.

**Why:** Create catalog bursts should not 401/500 a single-connection store; desks should not own retries.

**How:** `cache.load`; `useQuery` / `useQueries` join or wait their turn.

**Hash:** `2f1e00df0fc76ce3bb3b6e8ef1b1cc7f59a6eabd`

## List GETs run one at a time (active)

**What:** QueryGate list fetches are sequential with one retry.

**Why:** Parallel list GETs on one DuckDB connection blanked Create with actor errors.

**How:** `useQueries` serial loop; wait if actor is missing.

**Hash:** `65816376c6b4711b4652042798a7ec1d9eea4121`

## Relation popup writes catalog ids (active)

**What:** Overlay table picker writes a catalog id (or several) onto a form field.

**Why:** FooId is a pointer. Typing it or stuffing it into `<select>` does not scale.

**How:** `RelationPopup`; DataTable `onPick`; Layout desk demo; `npm test` relation.

**Hash:** `ae7aed0bed673a86c9eb0728e461a7699840dbc4`

## Drop product-origin names from the public kit (active)

**What:** Public grumpy-react copy has no SkyControl or Skyport names.

**Why:** The kit is the product.

**How:** README, docs, comments, tests.

**Hash:** `fb2e719d4d27de6c4bd214aa331dc383e4a0b363`

## Demo actually renders on Pages (active)

**What:** Fix blank GitHub Pages demo (empty `#root` after a render throw).

**Why:** Integrity attributes were not the failure. The tree unmounted.

**How:** Leave React un-re-minified; quote SRI; classic JSX.

**Hash:** `418ccca5bada950f88480b7588347ec57900d6fd`

## Webpack resolves React from the demo (active)

**What:** CI webpack finds React for `src/*.jsx`.

**Why:** GitHub Actions `npm ci` in demo does not hoist React to the repo root.

**How:** `resolve.modules` = demo/node_modules first.

**Hash:** `62b17a71ff6c8c5a61760034734187ec07611080`

## Webpack SRI demo on GitHub Pages (active)

**What:** Webpack production demo with SRI, Pages mirror, GitHub release checksums.

**Why:** Do not load unsigned JS. Pin bytes with SRI.

**How:** `webpack-subresource-integrity`; Pages `/grumpy-react/`; `SHA256SUMS` on the Release.

**Hash:** `77394d062841c456dd939d90b9a413dfc23e0f02`

## Extract form/table/cache React kit (active)

**What:** Publish the KVC / table / query-cache React port as its own MIT package with a demo.

**Why:** “Smart table from key paths” and “wrap the widgets that need precincts” are general, not election-only.

**How:** `grumpy-react` repo; ZTE depends via `file:`; `npm test`; demo two desks.

**Hash:** `11ed26b98cdeb787749e9e65c707cc11374cee29`
