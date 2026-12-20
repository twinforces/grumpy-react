import { normalizeKeyPath, labelForKeyPath } from "./tableHelper.js";
import { patchKeyPath, valueForKeyPath } from "./keyPath.js";
import KvcField from "./KvcField.jsx";
import RelationPopup from "./RelationPopup.jsx";

/**
 * Inspector layout with KvcField (or RelationPopup) in the value cell.
 * Same key list as DataTable / VerticalTable. Working copy, not a ledger write.
 */
export default function EditForm({
  model,
  setModel,
  keyPaths,
  fields,
  actor,
  rows,
  empty = "None",
}) {
  const specs = keyPaths || [];
  if (model == null || specs.length === 0) {
    return <p className="text-sm text-slate-500">{empty}</p>;
  }
  return (
    <table className="w-full text-left text-sm text-slate-300">
      <tbody>
        {specs.map((spec) => {
          const { key } = normalizeKeyPath(spec);
          const field = spec.field || fields?.[key];
          const title = labelForKeyPath(spec, fields);
          return (
            <tr key={key} className="border-t border-slate-800 align-top">
              <th className="w-1/3 py-1 pr-3 font-medium text-slate-400">
                {title}
                {field?.required ? (
                  <span className="ml-1 text-amber-400" aria-hidden="true">
                    *
                  </span>
                ) : null}
              </th>
              <td className="py-1">
                {field?.request ? (
                  <RelationPopup
                    actor={actor}
                    field={field}
                    label=""
                    value={valueForKeyPath(model, key) ?? (field.multiple ? [] : "")}
                    onChange={(id) => setModel(patchKeyPath(model, key, id))}
                    rows={rows}
                    multiple={Boolean(field.multiple)}
                    showLabel={false}
                  />
                ) : (
                  <KvcField
                    model={model}
                    setModel={setModel}
                    fieldName={key}
                    field={field}
                    showLabel={false}
                  />
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
