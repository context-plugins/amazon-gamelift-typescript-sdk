import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetConfiguration = {
  /**
   * Desired value to use with a target-based scaling policy. The value must be relevant for
   * whatever metric the scaling policy is using. For example, in a policy using the metric
   * PercentAvailableGameSessions, the target value should be the preferred size of the fleet's
   * buffer (the percent of capacity that should be idle and ready for new game sessions).
   */
  targetValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetConfigurationSchema: Schema<TargetConfiguration> = s.object<TargetConfiguration>(
  {
    targetValue: s.float64(),
    _keysMap: {
      targetValue: "TargetValue",
    },
  },
  { additionalProperties: s.json() },
);
