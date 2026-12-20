# Query cache and QueryGate

**Why:** Two screens asking “give me the list of precincts” is how UIs go stale and how you pay for the same GET twice. SkyControl’s dataFetcher fetched on first need (spinny) and reused a TTL.

**What:** `getCache()` is a process-wide map keyed by `actor|name|sorted params`. `useQuery` / `useQueries` fetch through `QueryFetcherProvider`. `QueryGate` wraps children: fallback while the first fetch is empty, then render (function children get the query object).

**How:** `src/dataCache.js`, `src/useQuery.js`, `src/QueryGate.jsx`. `fetchQuery(name, params, actor)` is injected. `refetch()` invalidates by query name. Default TTL 30 seconds. This is not React Query; it is a small shared map.
