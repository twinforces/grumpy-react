# Demo

Catalog and Layout desks share `ListPrecincts`. Pencil copies a row onto a form. Save writes the in-memory store and invalidates the TTL.

```bash
npm install
npm run dev
```

Open http://127.0.0.1:5174 . Switch desks: the second visit should skip the spinny while the cache is warm.

Production (Subresource Integrity, SHA-384):

```bash
PUBLIC_PATH=/ npm run build
```

GitHub Pages uses `PUBLIC_PATH=/grumpy-react/` so the mirror is https://twinforces.github.io/grumpy-react/ . `dist/index.html` must contain `integrity="sha384-`. `SHA256SUMS` and `sri.json` go on the GitHub Release.
