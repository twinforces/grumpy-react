import { createContext, createElement } from "react";

/** Same slot even if webpack duplicates this module or createContext. */
export const FETCH_QUERY_SLOT = Symbol.for("grumpy-react.fetchQuery");

/** Own module so webpack cannot inline Provider against a second createContext. */
export const QueryFetcherContext = createContext(null);

export function QueryFetcherProvider({ fetchQuery, children }) {
  globalThis[FETCH_QUERY_SLOT] = fetchQuery;
  return createElement(QueryFetcherContext.Provider, { value: fetchQuery }, children);
}
