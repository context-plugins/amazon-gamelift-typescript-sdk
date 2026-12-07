import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidateMatchmakingRuleSetInput = {
  /** A collection of matchmaking rules to validate, formatted as a JSON string. */
  ruleSetBody: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateMatchmakingRuleSetInputSchema: Schema<ValidateMatchmakingRuleSetInput> =
  s.object<ValidateMatchmakingRuleSetInput>(
    {
      ruleSetBody: s.string(),
      _keysMap: {
        ruleSetBody: "RuleSetBody",
      },
    },
    { additionalProperties: s.json() },
  );
