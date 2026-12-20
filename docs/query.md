# Query cache and QueryGate

**Why:** Two screens asking “give me the list of precincts” is how UIs go stale and how you pay for the same GET twice. Fetch on first need (spinny) and reuse a TTL.

**What:** `cache.load` is the request manager. `useQuery` / `useQueries` / `QueryGate` are the React wrapper: they call `load` and `setState` when the flight finishes. `QueryGate` wraps widgets (including relation popups): fallback while the first fetch is empty, then render (function children get the query object).

**How:** `src/dataCache.js`, `src/useQuery.js`, `src/QueryGate.jsx`. `fetchQuery(name, params, actor)` is injected. A warm TTL hit returns, the same key joins one in-flight GET, and distinct names share one flight so a single-connection store is not a parallel pool. Do not `fetch` lists beside the wrapper. `refetch()` invalidates by query name. Default TTL 30 seconds. This is not React Query; it is a small shared map.
