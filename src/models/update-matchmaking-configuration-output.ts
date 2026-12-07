import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  matchmakingConfigurationSchema,
  type MatchmakingConfiguration,
} from "./matchmaking-configuration.js";

export type UpdateMatchmakingConfigurationOutput = {
  configuration?: MatchmakingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateMatchmakingConfigurationOutputSchema: Schema<UpdateMatchmakingConfigurationOutput> =
  s.object<UpdateMatchmakingConfigurationOutput>(
    {
      configuration: s.optional(s.lazy(() => matchmakingConfigurationSchema)),
      _keysMap: {
        configuration: "Configuration",
      },
    },
    { additionalProperties: s.json() },
  );
