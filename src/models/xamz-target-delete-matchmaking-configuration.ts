import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteMatchmakingConfiguration = {
  GameLiftDeleteMatchmakingConfiguration: "GameLift.DeleteMatchmakingConfiguration",
} as const;
export type XAmzTargetDeleteMatchmakingConfiguration =
  | (typeof XAmzTargetDeleteMatchmakingConfiguration)[keyof typeof XAmzTargetDeleteMatchmakingConfiguration]
  | (string & {});

export const xAmzTargetDeleteMatchmakingConfigurationSchema: EnumSchema<XAmzTargetDeleteMatchmakingConfiguration> =
  s.enumOf<XAmzTargetDeleteMatchmakingConfiguration>(XAmzTargetDeleteMatchmakingConfiguration);
