import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFleetsOutput = {
  /** A set of fleet IDs that match the list request. */
  fleetIds?: string[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFleetsOutputSchema: Schema<ListFleetsOutput> = s.object<ListFleetsOutput>(
  {
    fleetIds: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
    _keysMap: {
      fleetIds: "FleetIds",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
