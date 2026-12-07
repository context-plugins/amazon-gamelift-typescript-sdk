import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteMatchmakingRuleSetInput = {
  /**
   * A unique identifier for the matchmaking rule set to be deleted. (Note: The rule set name is
   * different from the optional "name" field in the rule set body.) You can use either the rule set
   * name or ARN value.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMatchmakingRuleSetInputSchema: Schema<DeleteMatchmakingRuleSetInput> =
  s.object<DeleteMatchmakingRuleSetInput>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
