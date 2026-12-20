/** In-memory CQRS stand-in. Latency so QueryGate’s spinny is visible once. */

import { flushOnWrite, registerRequest, registerSchema } from "grumpy-react";
import { MODELS } from "./models.js";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

const db = {
  parties: [
    { id: "DEM", abbreviation: "DEM", name: "Democratic" },
    { id: "REP", abbreviation: "REP", name: "Republican" },
  ],
  precincts: [
    {
      id: "p-dunes",
      Type: "precinct",
      Number: "001",
      Name: { Text: [{ Value: "Dunes City" }] },
    },
    {
      id: "p-oak",
      Type: "precinct",
      Number: "014",
      Name: { Text: [{ Value: "Oakridge" }] },
    },
  ],
};

export async function fetchQuery(name, _params, _actor) {
  await delay(280);
  if (name === "ListParties") return { parties: db.parties.map((p) => ({ ...p })) };
  if (name === "ListPrecincts") return { items: db.precincts.map((p) => ({ ...p })) };
  throw new Error(`unknown query ${name}`);
}

export function saveParty(model) {
  flushOnWrite("POST");
  const id = model.abbreviation;
  const row = { id, abbreviation: model.abbreviation, name: model.name };
  const i = db.parties.findIndex((p) => p.id === id);
  if (i >= 0) db.parties[i] = row;
  else db.parties.push(row);
  return row;
}

registerRequest({
  name: "ListParties",
  idKey: "abbreviation",
  keyPaths: ["abbreviation", "name"],
  extractRows: (body) => body?.parties || [],
});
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

registerRequest({
  name: "ListPrecincts",
  idKey: "id",
  keyPaths: PRECINCT_PATHS,
  extractRows: (body) => body?.items || [],
});

registerSchema({
  name: "Party",
  title: "Party",
  request: "ListParties",
  fields: MODELS.Party.fields,
  idKey: "abbreviation",
  keyPaths: ["abbreviation", "name"],
});
registerSchema({
  name: "Precinct",
  title: "Precinct",
  request: "ListPrecincts",
  fields: MODELS.Precinct.fields,
  idKey: "id",
  keyPaths: PRECINCT_PATHS,
  editPaths: ["Type", "name", "Number"],
});

export function savePrecinct(model) {
  flushOnWrite("POST");
  const id = model.id || `p-${model.name}`.toLowerCase().replace(/\s+/g, "-");
  const row = {
    id,
    Type: model.Type || "precinct",
    Number: model.Number || "",
    Name: { Text: [{ Value: model.name }] },
  };
  const i = db.precincts.findIndex((p) => p.id === id);
  if (i >= 0) db.precincts[i] = row;
  else db.precincts.push(row);
  return row;
}
