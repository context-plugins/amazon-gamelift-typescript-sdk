import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateMatchmakingConfiguration = {
  GameLiftUpdateMatchmakingConfiguration: "GameLift.UpdateMatchmakingConfiguration",
} as const;
export type XAmzTargetUpdateMatchmakingConfiguration =
  | (typeof XAmzTargetUpdateMatchmakingConfiguration)[keyof typeof XAmzTargetUpdateMatchmakingConfiguration]
  | (string & {});

export const xAmzTargetUpdateMatchmakingConfigurationSchema: EnumSchema<XAmzTargetUpdateMatchmakingConfiguration> =
  s.enumOf<XAmzTargetUpdateMatchmakingConfiguration>(XAmzTargetUpdateMatchmakingConfiguration);
