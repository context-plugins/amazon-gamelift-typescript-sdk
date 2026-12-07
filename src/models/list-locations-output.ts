import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationModelSchema, type LocationModel } from "./location-model.js";

export type ListLocationsOutput = {
  /**
   * A collection of locations, including both Amazon Web Services and custom locations. Each
   * location includes a name and ping beacon information that can be used to measure network
   * latency between player devices and the location.
   */
  locations?: LocationModel[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLocationsOutputSchema: Schema<ListLocationsOutput> = s.object<ListLocationsOutput>(
  {
    locations: s.optional(s.array(s.lazy(() => locationModelSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      locations: "Locations",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
