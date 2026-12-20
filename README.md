# grumpy-react

HTML form values are always strings. Lists get asked for over and over. Tables get a column list and then a pile of `onChange` handlers. This package is the opposite of that:

- **Key-value coding** late-binds fields to objects (`name`, `Name.Text.@0.Value`).
- **UIType** formats, validates, and sorts because the DOM is a string.
- **TableHelper** — a list of key paths is a table of rows, an inspector for one object, or an edit form (`KvcField` instead of static text). Labels come from clerk `field.label` or an explicit path `title`, not from guessing at the key. Pencil copies a row onto the form working copy. Save is still the host’s command.
- **QueryGate** — wrap the widgets that need a list (including relation popups). That wrap turns the view tree into a data dependency tree. Duplicate needs on the page are zero cost, so the UI is pluggable. First mount fetches (spinny). Later mounts reuse the TTL.
- **RelationPopup** — overlay a smart table, pick a row, write the id (or several ids) onto a field. QueryGate wraps the control. Not a native `<select>` of every catalog row.
- **Named requests** — register every list GET ahead of time. A to-one field stores that name. Duplicate names on the page are still zero cost.
- **Schema browser** — register each object (request + fields + optional Command). Search, inspect, and edit are one widget.

Election-office existence checks stay on the server. This library is the dumb, useful form and list layer.

## Install

```bash
npm install github:twinforces/grumpy-react
```

Peer: React 18+. Core entry (`grumpy-react`) is plain JS so Node tests can import types and `mergeModels`. Widgets are `grumpy-react/ui` (JSX; the host compiler handles them). ZTE uses Vite; this repo’s public demo uses webpack so **Subresource Integrity** can pin SHA-384 of every script and stylesheet.

Sibling checkout (how [ZTE](https://github.com/twinforces/zte) wires it today):

```json
"grumpy-react": "file:../../../grumpy-react"
```

## Quick start

```jsx
import {
  QueryFetcherProvider,
  pickKeyPaths,
  mergeModels,
} from "grumpy-react";
import { QueryGate, DataTable, KvcField, RelationPopup } from "grumpy-react/ui";

const GENERATED = {
  Party: { fields: { abbreviation: { type: "string", required: true }, name: { type: "string" } } },
};
const HELP = {
  Party: {
    fields: {
      abbreviation: { label: "abbreviation", placeholder: "DEM", subText: "Short id" },
      name: { label: "party name" },
    },
  },
};
const MODELS = mergeModels(GENERATED, HELP);

function Catalog({ actor }) {
  return (
    <QueryGate requests={[{ name: "ListParties" }]} actor={actor}>
      {(q) => (
        <PartyEditor
          rows={q.data.ListParties?.parties || []}
          fields={MODELS.Party.fields}
          onSaved={q.refetch}
        />
      )}
    </QueryGate>
  );
}

function PartyEditor({ rows, fields, onSaved }) {
  const [model, setModel] = useState({ abbreviation: "", name: "" });
  return (
    <>
      <DataTable
        rows={rows}
        keyPaths={["abbreviation", "name"]}
        fields={fields}
        onEdit={(row) => setModel(pickKeyPaths(row, ["abbreviation", "name"]))}
      />
      <KvcField model={model} setModel={setModel} fieldName="abbreviation" field={fields.abbreviation} required />
      <KvcField model={model} setModel={setModel} fieldName="name" field={fields.name} required />
    </>
  );
}

export function App() {
  return (
    <QueryFetcherProvider fetchQuery={fetchQuery}>
      <Catalog actor="demo" />
    </QueryFetcherProvider>
  );
}
```

`fetchQuery(name, params, actor)` is yours. HTTP, in-memory, anything that returns a promise. The cache keys on `actor|name|params`.

## Demo (live)

[twinforces.github.io/grumpy-react](https://twinforces.github.io/grumpy-react/) is the webpack production build. Script and CSS tags carry `integrity="sha384-…"`. GitHub Releases attach `SHA256SUMS` and `sri.json`.

```bash
cd demo && npm install && npm run dev
PUBLIC_PATH=/ npm run build   # local dist with SRI, publicPath /
```

Two desks share `ListPrecincts`. Pencil copies a row onto the form. Layout’s relation popup writes the precinct id (and can toggle several parties). Save writes the in-memory store and invalidates the cache so both desks stay fresh. Details: [docs/sri.md](docs/sri.md).

## Docs

| Note | Why it exists |
|---|---|
| [docs/CHOICES.md](docs/CHOICES.md) | What we picked and refused |
| [docs/kvc.md](docs/kvc.md) | Late-bind + typed fields |
| [docs/table.md](docs/table.md) | Key-path tables and the pencil |
| [docs/relation.md](docs/relation.md) | Overlay picker writes catalog ids |
| [docs/query.md](docs/query.md) | TTL cache and QueryGate |
| [docs/generation-gap.md](docs/generation-gap.md) | Generated wire types vs hand-written help |
| [docs/sri.md](docs/sri.md) | Subresource Integrity (SHA checksums on scripts) |
| [docs/CHANGELOG.md](docs/CHANGELOG.md) | Durable history |
| [docs/RECENTGOALS.md](docs/RECENTGOALS.md) | Current scratchpad |

## Tests

```bash
npm test
```

## License

MIT.
