import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchmakingRuleSetSchema, type MatchmakingRuleSet } from "./matchmaking-rule-set.js";

export type DescribeMatchmakingRuleSetsOutput = {
  /** A collection of requested matchmaking rule set objects. */
  ruleSets: MatchmakingRuleSet[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMatchmakingRuleSetsOutputSchema: Schema<DescribeMatchmakingRuleSetsOutput> =
  s.object<DescribeMatchmakingRuleSetsOutput>(
    {
      ruleSets: s.array(s.lazy(() => matchmakingRuleSetSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ruleSets: "RuleSets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
