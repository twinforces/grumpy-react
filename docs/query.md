# Query cache and QueryGate

**Why:** The React wrapper is not a spinner helper. Wrapping a widget in `QueryGate` (or calling `useQuery` from it) turns a **view tree** — where the field sits because of layout — into a **data dependency tree** — what that widget needs. Two precinct pickers on two desks are one `ListReportingUnits` node. Fetching in a click handler, or only inside an open dialog, leaves that node off the tree.

The cache makes a second copy of that node on the same page **zero cost**. Drop another popup anywhere; if the list is already in flight or in TTL, it is free. That is what makes the UI pluggable: widgets declare their own needs and do not ask a parent to thread arrays down.

**What:** `cache.load` is the request manager over that dependency tree. Duplicate keys join or hit TTL. `useQuery` / `useQueries` / `QueryGate` are the React wrapper: they declare the needs, call `load`, and `setState` when the flight finishes. `QueryGate` wraps widgets (including relation popups): fallback while the first fetch is empty, then render (function children get the query object).

**How:** `src/dataCache.js`, `src/useQuery.js`, `src/QueryGate.jsx`, `src/requestRepo.js`. Hosts `registerRequest` every list GET by name. A to-one field stores that name (`field.request`). Widgets `getRequest` / `requestsForRelation`; they do not invent query names in JSX. `fetchQuery(name, params, actor)` is injected. A warm TTL hit returns, the same key joins one in-flight GET, and distinct names share one flight so a single-connection store is not a parallel pool. Do not `fetch` lists beside the wrapper — that is a second tree. `refetch()` invalidates by query name. Default TTL 30 seconds. This is not React Query; it is a small shared map.
