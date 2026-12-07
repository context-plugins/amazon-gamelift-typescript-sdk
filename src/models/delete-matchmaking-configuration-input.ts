import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteMatchmakingConfigurationInput = {
  /**
   * A unique identifier for the matchmaking configuration. You can use either the configuration
   * name or ARN value.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMatchmakingConfigurationInputSchema: Schema<DeleteMatchmakingConfigurationInput> =
  s.object<DeleteMatchmakingConfigurationInput>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
