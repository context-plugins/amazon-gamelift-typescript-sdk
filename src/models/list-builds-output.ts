import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buildSchema, type Build } from "./build.js";

export type ListBuildsOutput = {
  /** A collection of build resources that match the request. */
  builds?: Build[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBuildsOutputSchema: Schema<ListBuildsOutput> = s.object<ListBuildsOutput>(
  {
    builds: s.optional(s.array(s.lazy(() => buildSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      builds: "Builds",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
