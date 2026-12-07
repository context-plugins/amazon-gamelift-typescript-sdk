import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchmakingRuleSetSchema, type MatchmakingRuleSet } from "./matchmaking-rule-set.js";

export type CreateMatchmakingRuleSetOutput = {
  ruleSet: MatchmakingRuleSet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMatchmakingRuleSetOutputSchema: Schema<CreateMatchmakingRuleSetOutput> =
  s.object<CreateMatchmakingRuleSetOutput>(
    {
      ruleSet: matchmakingRuleSetSchema,
      _keysMap: {
        ruleSet: "RuleSet",
      },
    },
    { additionalProperties: s.json() },
  );
