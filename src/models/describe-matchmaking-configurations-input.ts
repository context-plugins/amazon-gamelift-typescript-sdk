import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeMatchmakingConfigurationsInput = {
  /**
   * A unique identifier for the matchmaking configuration(s) to retrieve. You can use either the
   * configuration name or ARN value. To request all existing configurations, leave this parameter
   * empty.
   */
  names?: string[];
  /**
   * A unique identifier for the matchmaking rule set. You can use either the rule set name or ARN
   * value. Use this parameter to retrieve all matchmaking configurations that use this rule set.
   */
  ruleSetName?: string;
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages. This parameter is limited to 10.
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

export const describeMatchmakingConfigurationsInputSchema: Schema<DescribeMatchmakingConfigurationsInput> =
  s.object<DescribeMatchmakingConfigurationsInput>(
    {
      names: s.optional(s.array(s.string())),
      ruleSetName: s.optional(s.string()),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        names: "Names",
        ruleSetName: "RuleSetName",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
