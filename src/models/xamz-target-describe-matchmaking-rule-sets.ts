import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMatchmakingRuleSets = {
  GameLiftDescribeMatchmakingRuleSets: "GameLift.DescribeMatchmakingRuleSets",
} as const;
export type XAmzTargetDescribeMatchmakingRuleSets =
  | (typeof XAmzTargetDescribeMatchmakingRuleSets)[keyof typeof XAmzTargetDescribeMatchmakingRuleSets]
  | (string & {});

export const xAmzTargetDescribeMatchmakingRuleSetsSchema: EnumSchema<XAmzTargetDescribeMatchmakingRuleSets> =
  s.enumOf<XAmzTargetDescribeMatchmakingRuleSets>(XAmzTargetDescribeMatchmakingRuleSets);
