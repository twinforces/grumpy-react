import { useQueries } from "./useQuery.js";

/**
 * Turns this branch of the view tree into a data dependency.
 * A duplicate need elsewhere on the page is free (TTL / in-flight).
 * cache.load owns the GET; this wrapper owns the re-render.
 */
export default function QueryGate({
  requests,
  actor,
  children,
  fallback = <p className="text-sm text-slate-500">Loading…</p>,
}) {
  const q = useQueries(requests, actor);
  if (q.error && Object.keys(q.data || {}).length === 0) {
    return (
      <p className="text-sm text-amber-400" role="alert">
        {String(q.error.message || q.error)}
      </p>
    );
  }
  if (q.loading && Object.keys(q.data || {}).length === 0) return fallback;
  if (typeof children === "function") return children(q);
  return children;
}