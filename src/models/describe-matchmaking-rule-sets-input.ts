import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeMatchmakingRuleSetsInput = {
  /**
   * A list of one or more matchmaking rule set names to retrieve details for. (Note: The rule set
   * name is different from the optional "name" field in the rule set body.) You can use either the
   * rule set name or ARN value.
   */
  names?: string[];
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

export const describeMatchmakingRuleSetsInputSchema: Schema<DescribeMatchmakingRuleSetsInput> =
  s.object<DescribeMatchmakingRuleSetsInput>(
    {
      names: s.optional(s.array(s.string())),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        names: "Names",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
