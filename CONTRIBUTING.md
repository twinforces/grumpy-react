# Contributing

Keep the package general. Election-office models, NIST generators, and ledger commands belong in the host app (for example ZTE), not here.

- Why-first docs in `docs/`.
- `npm test` before a commit.
- Pencil is a working copy. Do not add hard-delete or SQL update helpers.
- `fetchQuery` stays injected. Do not bake a URL scheme into the cache.
