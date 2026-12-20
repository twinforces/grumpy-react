# CHANGELOG

Long-term history. What / Why / How + git hash.

## 2026-12-19 — Extract SkyControl React port

**What:** First cut of grumpy-react: key paths, UIType, KvcField, TableHelper + pencil DataTable, TTL cache, QueryGate, generation-gap merge. Demo desks share a precinct list.

**Why:** The same form/table/cache layer is useful outside ZTE. Shipping it inside an election repo hides it.

**How:** `src/`; Vite demo with an in-memory `fetchQuery`; docs in What/Why/How.

**Hash:** `11ed26b98cdeb787749e9e65c707cc11374cee29`
