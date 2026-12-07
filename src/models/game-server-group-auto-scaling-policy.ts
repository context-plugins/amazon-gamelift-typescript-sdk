import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetTrackingConfigurationSchema,
  type TargetTrackingConfiguration,
} from "./target-tracking-configuration.js";

export type GameServerGroupAutoScalingPolicy = {
  /**
   * Length of time, in seconds, it takes for a new instance to start new game server processes and
   * register with Amazon GameLift Servers FleetIQ. Specifying a warm-up time can be useful,
   * particularly with game servers that take a long time to start up, because it avoids prematurely
   * starting new instances.
   */
  estimatedInstanceWarmup?: number;
  targetTrackingConfiguration: TargetTrackingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameServerGroupAutoScalingPolicySchema: Schema<GameServerGroupAutoScalingPolicy> =
  s.object<GameServerGroupAutoScalingPolicy>(
    {
      estimatedInstanceWarmup: s.optional(s.int()),
      targetTrackingConfiguration: targetTrackingConfigurationSchema,
      _keysMap: {
        estimatedInstanceWarmup: "EstimatedInstanceWarmup",
        targetTrackingConfiguration: "TargetTrackingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
