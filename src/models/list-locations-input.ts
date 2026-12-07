import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListLocationsInput = {
  /**
   * Filters the list for AWS or CUSTOM locations. Use this parameter to narrow down results to only
   * Amazon Web Services-managed locations (Amazon EC2 or container) or only your custom locations
   * (such as an Amazon GameLift Servers Anywhere fleet).
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLocationsInputSchema: Schema<ListLocationsInput> = s.object<ListLocationsInput>(
  {
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
    limit: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      filters: "Filters",
      limit: "Limit",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
