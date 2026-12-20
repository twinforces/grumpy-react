# Contributing

Keep the package general. Election-office models, NIST generators, and ledger commands belong in the host app (for example ZTE), not here.

- Why-first docs in `docs/`.
- `npm test` before a commit.
- Pencil is a working copy. EditForm is inspector layout with fields. Do not add hard-delete or SQL update helpers.
- Relation popups write ids. Do not turn them into existence checks or native selects.
- `fetchQuery` stays injected. Do not bake a URL scheme into the cache.
- Register named list requests ahead of time. To-one fields store the request name; widgets look it up.
- Labels come from clerk `field.label` or an explicit path `title`. Do not derive English from the key name.
