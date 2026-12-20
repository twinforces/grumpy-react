import { typeFromField, UIType } from "./uiTypes.js";
import { rowsFromObject } from "./tableHelper.js";

const defaultType = new UIType();

/**
 * Key / value inspector for one object. Same key-path list as DataTable,
 * turned on its side. Labels come from labelForKeyPath.
 */
export default function VerticalTable({
  object,
  keyPaths,
  fields,
  empty = "None",
}) {
  const rows = rowsFromObject(object, keyPaths || [], fields || {});
  if (object == null || rows.length === 0) {
    return <p className="text-sm text-slate-500">{empty}</p>;
  }
  return (
    <table className="w-full text-left text-sm text-slate-300">
      <tbody>
        {rows.map((row) => {
          const ui = typeFromField(row.field) || defaultType;
          return (
            <tr key={row.key} className="border-t border-slate-800 align-top">
              <th className="w-1/3 py-1 pr-3 font-medium text-slate-400">
                {row.title}
              </th>
              <td className="py-1">{ui.displayFormat(row.value)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
