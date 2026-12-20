import { useState } from "react";
import QueryGate from "./QueryGate.jsx";
import DataTable from "./DataTable.jsx";
import VerticalTable from "./VerticalTable.jsx";
import EditForm from "./EditForm.jsx";
import { getRequest } from "./requestRepo.js";
import { getSchema } from "./schemaRepo.js";
import {
  emptyFromFields,
  keyPathsFromFields,
  pickKeyPaths,
} from "./tableHelper.js";

/**
 * Search table + inspector + edit form for one registered schema.
 * Pencil copies a row onto the working copy. Save is the host’s command.
 * No command: search and inspect only.
 */
export default function SchemaBrowser({
  actor,
  schema: schemaRef,
  onSave,
  saveLabel = "Save",
  empty = "None",
}) {
  const schema = typeof schemaRef === "string" ? getSchema(schemaRef) : schemaRef;
  const spec = getRequest(schema.request);
  const fields = schema.fields || {};
  const listPaths = schema.keyPaths || spec.keyPaths || keyPathsFromFields(fields);
  const inspectPaths =
    schema.inspectPaths || keyPathsFromFields(fields) || listPaths;
  const editPaths = schema.editPaths || keyPathsFromFields(fields);
  const idKey = schema.idKey || spec.idKey || "id";
  const extract =
    schema.extractRows ||
    spec.extractRows ||
    ((body) => body?.items || body?.rows || []);
  const inspectOnly = !schema.command;
  const blank = () => emptyFromFields(fields);

  const [selectedId, setSelectedId] = useState(null);
  const [model, setModel] = useState(blank);

  return (
    <QueryGate
      actor={actor}
      requests={[{ name: spec.name, params: spec.params || {} }]}
    >
      {(q) => {
        const rows = extract(q.data[spec.name]) || [];
        const selected = rows.find(
          (row) => String(row?.[idKey]) === String(selectedId),
        );
        return (
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="space-y-2">
              <h2 className="text-lg font-medium">{schema.title || schema.name}</h2>
              <DataTable
                search
                rows={rows}
                keyPaths={listPaths}
                fields={fields}
                idKey={idKey}
                selectedIds={selectedId == null ? [] : [selectedId]}
                empty={
                  schema.empty ||
                  empty ||
                  "None on this ledger yet. New still defines one."
                }
                onPick={(row) => setSelectedId(row[idKey])}
                onEdit={
                  inspectOnly
                    ? undefined
                    : (row) => {
                        setSelectedId(row[idKey]);
                        setModel({ ...blank(), ...pickKeyPaths(row, editPaths) });
                      }
                }
              />
            </section>
            <section className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-slate-200">Inspector</h3>
                <VerticalTable
                  object={selected}
                  keyPaths={inspectPaths}
                  fields={fields}
                  empty="Pick a row"
                />
              </div>
              {inspectOnly ? null : (
                <form
                  className="space-y-3"
                  onSubmit={(ev) => {
                    ev.preventDefault();
                    if (onSave) onSave(model, schema, q);
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-medium text-slate-200">Edit</h3>
                    <button
                      type="button"
                      className="text-xs text-sky-300"
                      onClick={() => {
                        setSelectedId(null);
                        setModel(blank());
                      }}
                    >
                      New
                    </button>
                  </div>
                  <EditForm
                    actor={actor}
                    model={model}
                    setModel={setModel}
                    keyPaths={editPaths}
                    fields={fields}
                  />
                  {onSave ? (
                    <button
                      type="submit"
                      className="rounded-md bg-emerald-600 px-4 py-2 text-sm text-white"
                    >
                      {saveLabel}
                    </button>
                  ) : null}
                </form>
              )}
            </section>
          </div>
        );
      }}
    </QueryGate>
  );
}
