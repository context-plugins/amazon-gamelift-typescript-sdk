import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidateMatchmakingRuleSetOutput = {
  /** A response indicating whether the rule set is valid. */
  valid?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateMatchmakingRuleSetOutputSchema: Schema<ValidateMatchmakingRuleSetOutput> =
  s.object<ValidateMatchmakingRuleSetOutput>(
    {
      valid: s.optional(s.boolean()),
      _keysMap: {
        valid: "Valid",
      },
    },
    { additionalProperties: s.json() },
  );
