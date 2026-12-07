import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListGameServerGroupsInput = {
  /** The game server groups' limit. */
  limit?: number;
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGameServerGroupsInputSchema: Schema<ListGameServerGroupsInput> =
  s.object<ListGameServerGroupsInput>(
    {
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
