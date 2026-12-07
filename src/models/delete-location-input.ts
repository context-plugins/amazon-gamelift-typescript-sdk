import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLocationInput = {
  /** The location name of the custom location to be deleted. */
  locationName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLocationInputSchema: Schema<DeleteLocationInput> = s.object<DeleteLocationInput>(
  {
    locationName: s.string(),
    _keysMap: {
      locationName: "LocationName",
    },
  },
  { additionalProperties: s.json() },
);
