import { useState } from "react";
import { listSchemas } from "grumpy-react";
import { RelationPopup, Inspector, SchemaBrowser } from "grumpy-react/ui";
import { MODELS } from "./models.js";
import { saveParty, savePrecinct } from "./mockApi.js";

const ACTOR = "demo";

function CatalogDesk() {
  const schemas = listSchemas();
  const [schemaName, setSchemaName] = useState(schemas[0]?.name || "Party");

  function onSave(model, schema, q) {
    if (schema.name === "Party") saveParty(model);
    if (schema.name === "Precinct") savePrecinct(model);
    q.refetch();
  }

  return (
    <div className="space-y-4">
      <label className="text-sm text-slate-400">
        Schema
        <select
          className="ml-2 rounded-md bg-slate-900 px-2 py-1 text-slate-200 ring-1 ring-slate-700"
          value={schemaName}
          onChange={(e) => setSchemaName(e.target.value)}
        >
          {schemas.map((s) => (
            <option key={s.name} value={s.name}>
              {s.title || s.name}
            </option>
          ))}
        </select>
      </label>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
        <SchemaBrowser key={schemaName} actor={ACTOR} schema={schemaName} onSave={onSave} />
      </div>
    </div>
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
          Catalog is search, inspector, and edit for every registered schema.
          Layout opens a real overlay, picks a row, and writes the id.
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
