# Query cache and QueryGate

**Why:** Two screens asking “give me the list of precincts” is how UIs go stale and how you pay for the same GET twice. Fetch on first need (spinny) and reuse a TTL.

**What:** `getCache()` is a process-wide map keyed by `actor|name|sorted params`. `useQuery` / `useQueries` fetch through `QueryFetcherProvider`. `QueryGate` wraps children: fallback while the first fetch is empty, then render (function children get the query object).

**How:** `src/dataCache.js`, `src/useQuery.js`, `src/QueryGate.jsx`. `fetchQuery(name, params, actor)` is injected. `cache.load` is the request manager: a warm TTL hit returns, the same key joins one in-flight GET, and distinct names share one flight so a single-connection store is not a parallel pool. Desks just `useQuery` / `useQueries`. `refetch()` invalidates by query name. Default TTL 30 seconds. This is not React Query; it is a small shared map.
