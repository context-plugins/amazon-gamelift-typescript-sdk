import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFleetsInput = {
  /**
   * A unique identifier for the build to request fleets for. Use this parameter to return only
   * fleets using a specified build. Use either the build ID or ARN value.
   */
  buildId?: string;
  /**
   * A unique identifier for the Realtime script to request fleets for. Use this parameter to return
   * only fleets using a specified script. Use either the script ID or ARN value.
   */
  scriptId?: string;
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

export const listFleetsInputSchema: Schema<ListFleetsInput> = s.object<ListFleetsInput>(
  {
    buildId: s.optional(s.string()),
    scriptId: s.optional(s.string()),
    limit: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      buildId: "BuildId",
      scriptId: "ScriptId",
      limit: "Limit",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
