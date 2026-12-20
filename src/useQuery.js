import { useContext, useEffect, useState } from "react";
import { cacheKey, getCache } from "./dataCache.js";
import { FETCH_QUERY_SLOT, QueryFetcherContext } from "./QueryFetcher.js";

export { QueryFetcherContext, QueryFetcherProvider } from "./QueryFetcher.js";

function useFetchQuery() {
  const ctx = useContext(QueryFetcherContext);
  if (typeof ctx === "function") return ctx;
  const g = globalThis[FETCH_QUERY_SLOT];
  return typeof g === "function" ? g : null;
}

const missingFetcher = new Error(
  "Wrap the tree in QueryFetcherProvider with a fetchQuery",
);

/**
 * If this is the first UI that needs the list, it requests (spinny until complete).
 * Later widgets share the TTL cache.
 */
export function useQuery(name, params, actor, { ttlMs = 30_000 } = {}) {
  const fetchQuery = useFetchQuery();
  const ready = typeof fetchQuery === "function";
  const cache = getCache();
  const key = cacheKey(name, params || {}, actor || "");
  const [tick, setTick] = useState(0);
  const [state, setState] = useState(() => {
    if (!ready) return { loading: false, data: null, error: missingFetcher };
    const hit = cache.get(key);
    if (hit !== undefined && !cache.stale(key, ttlMs)) {
      return { loading: false, data: hit, error: null };
    }
    return { loading: true, data: hit ?? null, error: null };
  });

  useEffect(() => {
    if (!ready) {
      setState({ loading: false, data: null, error: missingFetcher });
      return undefined;
    }
    const hit = tick === 0 ? cache.get(key) : undefined;
    if (hit !== undefined && !cache.stale(key, ttlMs)) {
      setState({ loading: false, data: hit, error: null });
      return undefined;
    }
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: null }));
    fetchQuery(name, params || {}, actor).then(
      (data) => {
        cache.put(key, data);
        if (!cancelled) setState({ loading: false, data, error: null });
      },
      (err) => {
        if (!cancelled) {
          setState({
            loading: false,
            data: null,
            error: err,
          });
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [key, actor, name, ttlMs, tick, ready, fetchQuery, JSON.stringify(params || {})]);

  return {
    ...state,
    refetch() {
      cache.invalidate(name);
      setTick((n) => n + 1);
    },
  };
}

/** Several queries, one TTL cache. First widget to need a list fetches; others reuse. */
export function useQueries(requests, actor, { ttlMs = 30_000 } = {}) {
  const fetchQuery = useFetchQuery();
  const ready = typeof fetchQuery === "function";
  const cache = getCache();
  const keys = (requests || []).map((r) =>
    cacheKey(r.name, r.params || {}, actor || ""),
  );
  const sig = keys.join(";");
  const [tick, setTick] = useState(0);
  const [state, setState] = useState(() => {
    if (!ready) return { loading: false, error: missingFetcher, data: {} };
    const data = {};
    let loading = false;
    for (let i = 0; i < (requests || []).length; i++) {
      const hit = cache.get(keys[i]);
      if (hit !== undefined && !cache.stale(keys[i], ttlMs)) {
        data[requests[i].name] = hit;
      } else {
        loading = true;
      }
    }
    return { loading, error: null, data };
  });

  useEffect(() => {
    if (!ready) {
      setState({ loading: false, error: missingFetcher, data: {} });
      return undefined;
    }
    let cancelled = false;
    const data = {};
    const missing = [];
    (requests || []).forEach((r, i) => {
      const hit = cache.get(keys[i]);
      if (hit !== undefined && !cache.stale(keys[i], ttlMs) && tick === 0) {
        data[r.name] = hit;
      } else {
        missing.push({ r, k: keys[i] });
      }
    });
    if (!actor) {
      setState((s) => ({ ...s, loading: true, error: null }));
      return undefined;
    }
    if (!missing.length) {
      setState({ loading: false, error: null, data });
      return undefined;
    }
    setState((s) => ({ ...s, loading: true, error: null, data: { ...s.data, ...data } }));
    (async () => {
      const next = { ...data };
      let err = null;
      for (const { r, k } of missing) {
        if (cancelled) return;
        try {
          const body = await fetchQuery(r.name, r.params || {}, actor);
          cache.put(k, body);
          next[r.name] = body;
        } catch (e) {
          try {
            const body = await fetchQuery(r.name, r.params || {}, actor);
            cache.put(k, body);
            next[r.name] = body;
          } catch (e2) {
            err = e2;
            break;
          }
        }
      }
      if (!cancelled) setState({ loading: false, error: err, data: next });
    })();
    return () => {
      cancelled = true;
    };
  }, [sig, actor, ttlMs, tick, ready, fetchQuery]);

  return {
    ...state,
    refetch() {
      for (const r of requests || []) cache.invalidate(r.name);
      setTick((n) => n + 1);
    },
  };
}
