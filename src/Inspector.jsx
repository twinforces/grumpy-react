import QueryGate from "./QueryGate.jsx";
import VerticalTable from "./VerticalTable.jsx";
import { getRequest } from "./requestRepo.js";

/**
 * Instant inspector: one id-shaped query + a list of keys.
 * QueryGate wraps so this is a data dependency, not a one-off GET.
 */
export default function Inspector({
  actor,
  request,
  params = {},
  extract,
  keyPaths,
  fields,
  empty = "None",
}) {
  const spec = getRequest(request, { params });
  const paths = keyPaths || spec.keyPaths;
  return (
    <QueryGate
      actor={actor}
      requests={[{ name: spec.name, params: spec.params || {} }]}
    >
      {(q) => {
        const body = q.data[spec.name];
        const object = extract ? extract(body, spec) : body;
        return (
          <VerticalTable
            object={object}
            keyPaths={paths}
            fields={fields}
            empty={empty}
          />
        );
      }}
    </QueryGate>
  );
}
