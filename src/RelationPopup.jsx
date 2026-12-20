import { useEffect, useId, useState } from "react";
import QueryGate from "./QueryGate.jsx";
import DataTable from "./DataTable.jsx";
import { requestsForRelation } from "./requestRepo.js";
import {
  defaultRowLabel,
  idsFromValue,
  labelsForIds,
  toggleId,
  writeValue,
} from "./relation.js";

/**
 * Pick a catalog row (or several) and write the id onto a form field.
 * Overlay, not a native <select>. field.request (or requests) names a
 * catalog GET registered ahead of time. QueryGate wraps the control so
 * this field is a data dependency, not a layout-only widget.
 */
export default function RelationPopup({
  actor,
  requests,
  rows = [],
  extractRows,
  field,
  keyPaths,
  idKey,
  ...control
}) {
  const specs = requestsForRelation(field, requests);
  if (!specs.length) {
    return (
      <RelationPopupControl
        {...control}
        field={field}
        rows={rows}
        keyPaths={keyPaths}
        idKey={idKey}
      />
    );
  }
  const gateRequests = specs.map((s) => ({
    name: s.name,
    params: s.params || {},
  }));
  const pull =
    extractRows ||
    ((data) =>
      specs.flatMap((s) => (s.extractRows ? s.extractRows(data[s.name]) : [])));
  return (
    <QueryGate actor={actor} requests={gateRequests}>
      {(q) => (
        <RelationPopupControl
          {...control}
          field={field}
          rows={[...rows, ...pull(q.data)]}
          keyPaths={keyPaths || specs[0].keyPaths}
          idKey={idKey || specs[0].idKey || "id"}
        />
      )}
    </QueryGate>
  );
}

function RelationPopupControl({
  label,
  field,
  required,
  value,
  onChange,
  rows = [],
  keyPaths,
  fields,
  idKey = "id",
  labelFor,
  multiple = false,
  allowClear = true,
  empty = "None",
  pickLabel = "Choose",
  showLabel = true,
}) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);
  const shownLabel = label || field?.label || "";
  const isRequired = required || field?.required;
  const infoContent = field?.infoContent;
  const infoTitle = field?.infoTitle || shownLabel || "Help";
  const subText = field?.subText;
  const fmt = labelFor || ((row) => defaultRowLabel(row, idKey));

  function commit(nextIds) {
    onChange(writeValue(nextIds, multiple));
    if (!multiple) setOpen(false);
  }

  return (
    <div className="block text-sm text-slate-300">
      {showLabel ? (
        <span className="flex items-center gap-1">
          {shownLabel}
          {isRequired ? (
            <span className="text-amber-400" aria-hidden="true">
              *
            </span>
          ) : null}
          {infoContent ? (
            <button
              type="button"
              className="rounded-full px-1 text-xs text-sky-300 ring-1 ring-sky-800"
              aria-label={`Help: ${infoTitle}`}
              aria-expanded={openInfo}
              onClick={() => setOpenInfo((v) => !v)}
            >
              i
            </button>
          ) : null}
        </span>
      ) : null}
      <span className="mt-1 flex items-center gap-2">
        <button
          type="button"
          className="min-w-0 flex-1 rounded-md bg-slate-950 px-3 py-2 text-left text-sm ring-1 ring-slate-700"
          onClick={() => setOpen(true)}
        >
          <Summary
            value={value}
            rows={rows}
            idKey={idKey}
            labelFor={fmt}
            pickLabel={pickLabel}
          />
        </button>
        {allowClear && idsFromValue(value).length > 0 ? (
          <button
            type="button"
            className="shrink-0 text-xs text-slate-400 hover:text-slate-200"
            onClick={() => onChange(multiple ? [] : "")}
          >
            Clear
          </button>
        ) : null}
      </span>
      {openInfo && infoContent ? (
        <div className="mt-1 rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-200">
          <div className="font-medium text-sky-200">{infoTitle}</div>
          <p className="mt-0.5">{infoContent}</p>
        </div>
      ) : null}
      {subText ? <p className="mt-1 text-xs text-slate-400">{subText}</p> : null}
      {open ? (
        <Dialog
          titleId={titleId}
          title={shownLabel || pickLabel}
          multiple={multiple}
          onClose={() => setOpen(false)}
        >
          <Picker
            rows={rows}
            value={value}
            idKey={idKey}
            keyPaths={keyPaths}
            fields={fields}
            empty={empty}
            multiple={multiple}
            onPick={(row) =>
              commit(toggleId(idsFromValue(value), row[idKey], multiple))
            }
          />
        </Dialog>
      ) : null}
    </div>
  );
}

function Summary({ value, rows, idKey, labelFor, pickLabel }) {
  const ids = idsFromValue(value);
  if (ids.length === 0) {
    return <span className="text-slate-500">{pickLabel}</span>;
  }
  const labels = labelsForIds(rows, ids, { idKey, labelFor });
  return <span className="truncate text-slate-100">{labels.join(", ")}</span>;
}

function Picker({
  rows,
  value,
  idKey,
  keyPaths,
  fields,
  empty,
  multiple,
  onPick,
}) {
  return (
    <>
      {multiple ? (
        <p className="mb-2 text-xs text-slate-400">
          Click to add or remove. Done keeps the list.
        </p>
      ) : null}
      <DataTable
        rows={rows}
        keyPaths={keyPaths}
        fields={fields}
        empty={empty}
        idKey={idKey}
        selectedIds={idsFromValue(value)}
        onPick={onPick}
      />
    </>
  );
}

function Dialog({ titleId, title, multiple, onClose, children }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="max-h-[80vh] w-full max-w-lg overflow-auto rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 id={titleId} className="text-base font-medium text-slate-100">
            {title}
          </h3>
          <button
            type="button"
            className="text-sm text-sky-300 hover:text-sky-100"
            onClick={onClose}
          >
            {multiple ? "Done" : "Close"}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
