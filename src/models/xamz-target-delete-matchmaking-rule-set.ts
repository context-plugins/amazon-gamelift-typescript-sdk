import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteMatchmakingRuleSet = {
  GameLiftDeleteMatchmakingRuleSet: "GameLift.DeleteMatchmakingRuleSet",
} as const;
export type XAmzTargetDeleteMatchmakingRuleSet =
  | (typeof XAmzTargetDeleteMatchmakingRuleSet)[keyof typeof XAmzTargetDeleteMatchmakingRuleSet]
  | (string & {});

export const xAmzTargetDeleteMatchmakingRuleSetSchema: EnumSchema<XAmzTargetDeleteMatchmakingRuleSet> =
  s.enumOf<XAmzTargetDeleteMatchmakingRuleSet>(XAmzTargetDeleteMatchmakingRuleSet);
