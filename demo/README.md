# Demo

Catalog and Layout desks share `ListPrecincts`. Pencil copies a row onto a form. Save writes the in-memory store and invalidates the TTL.

```bash
npm install
npm run dev
```

Open the printed local URL. Switch desks: the second visit should skip the spinny while the cache is warm.
