import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMatchmakingConfigurations = {
  GameLiftDescribeMatchmakingConfigurations: "GameLift.DescribeMatchmakingConfigurations",
} as const;
export type XAmzTargetDescribeMatchmakingConfigurations =
  | (typeof XAmzTargetDescribeMatchmakingConfigurations)[keyof typeof XAmzTargetDescribeMatchmakingConfigurations]
  | (string & {});

export const xAmzTargetDescribeMatchmakingConfigurationsSchema: EnumSchema<XAmzTargetDescribeMatchmakingConfigurations> =
  s.enumOf<XAmzTargetDescribeMatchmakingConfigurations>(XAmzTargetDescribeMatchmakingConfigurations);
