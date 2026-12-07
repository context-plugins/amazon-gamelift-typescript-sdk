import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationModelSchema, type LocationModel } from "./location-model.js";

export type CreateLocationOutput = {
  location?: LocationModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLocationOutputSchema: Schema<CreateLocationOutput> = s.object<CreateLocationOutput>(
  {
    location: s.optional(s.lazy(() => locationModelSchema)),
    _keysMap: {
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
