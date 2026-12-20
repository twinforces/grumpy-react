import { mergeModels } from "grumpy-react";

/** Generated wire types (boring). Help lives in HELP so a regen cannot eat it. */
export const GENERATED = {
  Party: {
    fields: {
      abbreviation: { type: "string", required: true, maxLength: 8 },
      name: { type: "string", required: true },
    },
  },
  Precinct: {
    fields: {
      Type: {
        type: "enum",
        values: ["precinct", "district", "drop_box"],
      },
      name: { type: "string", required: true },
      Number: { type: "string" },
    },
  },
};

export const HELP = {
  Party: {
    fields: {
      abbreviation: {
        label: "abbreviation",
        placeholder: "DEM",
        subText: "Short id for this catalog row.",
        infoTitle: "Abbreviation",
        infoContent: "Working-copy id. Saving here is a demo Map.set, not a ledger.",
      },
      name: {
        label: "party name",
        placeholder: "Democratic",
        subText: "Printed next to the abbreviation.",
      },
    },
  },
  Precinct: {
    fields: {
      Type: {
        label: "type",
        subText: "Geography kind.",
      },
      name: {
        label: "name",
        placeholder: "Dunes City",
        subText: "Human label. Nested as Name.Text.0.Value on the wire.",
      },
      Number: {
        label: "number",
        placeholder: "001",
        subText: "Optional precinct number.",
      },
    },
  },
};

export const MODELS = mergeModels(GENERATED, HELP);
