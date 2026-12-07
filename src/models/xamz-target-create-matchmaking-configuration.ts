import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateMatchmakingConfiguration = {
  GameLiftCreateMatchmakingConfiguration: "GameLift.CreateMatchmakingConfiguration",
} as const;
export type XAmzTargetCreateMatchmakingConfiguration =
  | (typeof XAmzTargetCreateMatchmakingConfiguration)[keyof typeof XAmzTargetCreateMatchmakingConfiguration]
  | (string & {});

export const xAmzTargetCreateMatchmakingConfigurationSchema: EnumSchema<XAmzTargetCreateMatchmakingConfiguration> =
  s.enumOf<XAmzTargetCreateMatchmakingConfiguration>(XAmzTargetCreateMatchmakingConfiguration);
