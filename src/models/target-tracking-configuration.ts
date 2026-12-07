import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetTrackingConfiguration = {
  /** Desired value to use with a game server group target-based scaling policy. */
  targetValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetTrackingConfigurationSchema: Schema<TargetTrackingConfiguration> =
  s.object<TargetTrackingConfiguration>(
    {
      targetValue: s.float64(),
      _keysMap: {
        targetValue: "TargetValue",
      },
    },
    { additionalProperties: s.json() },
  );
