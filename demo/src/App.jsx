import { useState } from "react";
import { pickKeyPaths } from "grumpy-react";
import { QueryGate, DataTable, KvcField, RelationPopup, Inspector } from "grumpy-react/ui";
import { MODELS } from "./models.js";
import { saveParty, savePrecinct } from "./mockApi.js";

const ACTOR = "demo";
const PRECINCT_PATHS = [
  "id",
  "Type",
  {
    key: "name",
    path: "Name.Text.@0.Value",
    title: "name",
    fallback: (u) => u.name || u.Number || u.id,
  },
];

function CatalogDesk() {
  const [party, setParty] = useState({ abbreviation: "", name: "" });
  const [unit, setUnit] = useState({ Type: "precinct", name: "", Number: "" });

  return (
    <QueryGate
      actor={ACTOR}
      requests={[{ name: "ListParties" }, { name: "ListPrecincts" }]}
    >
      {(q) => {
        const parties = q.data.ListParties?.parties || [];
        const precincts = q.data.ListPrecincts?.items || [];
        return (
          <div className="grid gap-6 md:grid-cols-2">
            <form
              className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-5"
              onSubmit={(e) => {
                e.preventDefault();
                saveParty(party);
                q.refetch();
              }}
            >
              <h2 className="text-lg font-medium">Parties</h2>
              <p className="text-sm text-slate-400">
                Pencil copies the row onto the form. Save writes the demo store
                and invalidates the TTL.
              </p>
              <DataTable
                rows={parties}
                keyPaths={["abbreviation", "name"]}
                fields={MODELS.Party.fields}
                empty="No parties"
                onEdit={(row) =>
                  setParty(pickKeyPaths(row, ["abbreviation", "name"]))
                }
              />
              <KvcField
                model={party}
                setModel={setParty}
                fieldName="abbreviation"
                field={MODELS.Party.fields.abbreviation}
                required
              />
              <KvcField
                model={party}
                setModel={setParty}
                fieldName="name"
                field={MODELS.Party.fields.name}
                required
              />
              <button
                type="submit"
                className="rounded-md bg-emerald-600 px-4 py-2 text-sm text-white"
              >
                Save party
              </button>
            </form>
            <form
              className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-5"
              onSubmit={(e) => {
                e.preventDefault();
                savePrecinct(unit);
                q.refetch();
              }}
            >
              <h2 className="text-lg font-medium">Precincts</h2>
              <p className="text-sm text-slate-400">
                Nested name path. Layout desk reuses this list — no second GET
                while the TTL holds.
              </p>
              <DataTable
                rows={precincts}
                keyPaths={PRECINCT_PATHS}
                fields={MODELS.Precinct.fields}
                empty="No precincts"
                onEdit={(row) =>
                  setUnit({
                    ...pickKeyPaths(row, PRECINCT_PATHS),
                    Number: row.Number || "",
                  })
                }
              />
              <KvcField
                model={unit}
                setModel={setUnit}
                fieldName="Type"
                field={MODELS.Precinct.fields.Type}
              />
              <KvcField
                model={unit}
                setModel={setUnit}
                fieldName="name"
                field={MODELS.Precinct.fields.name}
                required
              />
              <KvcField
                model={unit}
                setModel={setUnit}
                fieldName="Number"
                field={MODELS.Precinct.fields.Number}
              />
              <button
                type="submit"
                className="rounded-md bg-emerald-600 px-4 py-2 text-sm text-white"
              >
                Save precinct
              </button>
            </form>
          </div>
        );
      }}
    </QueryGate>
  );
}

function LayoutDesk() {
  const [picked, setPicked] = useState("p-dunes");
  const [parties, setParties] = useState([]);
  return (
    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-5">
      <h2 className="text-lg font-medium">Layout desk</h2>
      <p className="text-sm text-slate-400">
        QueryGate wraps each popup, pulls through the request manager, and
        re-renders the closed summary. To-many toggles rows until Done.
      </p>
      <RelationPopup
        actor={ACTOR}
        label="Working precinct"
        pickLabel="Choose a precinct"
        field={{ request: "ListPrecincts" }}
        value={picked}
        onChange={setPicked}
        allowClear={false}
      />
      <RelationPopup
        actor={ACTOR}
        label="Primary parties"
        pickLabel="Choose parties"
        multiple
        field={{ request: "ListParties" }}
        fields={MODELS.Party.fields}
        value={parties}
        onChange={setParties}
      />
      <h3 className="pt-2 text-sm font-medium text-slate-200">Inspector</h3>
      <Inspector
        actor={ACTOR}
        request="ListPrecincts"
        extract={(body) => (body?.items || []).find((p) => p.id === picked)}
        fields={MODELS.Precinct.fields}
        empty="Pick a precinct"
      />
    </div>
  );
}

export default function App() {
  const [desk, setDesk] = useState("catalog");
  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
          grumpy-react
        </p>
        <h1 className="text-2xl font-semibold">Smart table + shared lists</h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Catalog builds CRUD from key paths. Layout opens a real overlay,
          picks a row, and writes the id. First visit spins; the other desk
          is instant while the TTL holds.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className={`rounded-md px-3 py-1 text-sm ${
              desk === "catalog"
                ? "bg-emerald-700 text-white"
                : "bg-slate-800 text-slate-300"
            }`}
            onClick={() => setDesk("catalog")}
          >
            Catalog
          </button>
          <button
            type="button"
            className={`rounded-md px-3 py-1 text-sm ${
              desk === "layout"
                ? "bg-emerald-700 text-white"
                : "bg-slate-800 text-slate-300"
            }`}
            onClick={() => setDesk("layout")}
          >
            Layout
          </button>
        </div>
      </header>
      {desk === "catalog" ? <CatalogDesk /> : <LayoutDesk />}
    </div>
  );
}
