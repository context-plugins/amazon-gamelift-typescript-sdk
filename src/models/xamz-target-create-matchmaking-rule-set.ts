import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateMatchmakingRuleSet = {
  GameLiftCreateMatchmakingRuleSet: "GameLift.CreateMatchmakingRuleSet",
} as const;
export type XAmzTargetCreateMatchmakingRuleSet =
  | (typeof XAmzTargetCreateMatchmakingRuleSet)[keyof typeof XAmzTargetCreateMatchmakingRuleSet]
  | (string & {});

export const xAmzTargetCreateMatchmakingRuleSetSchema: EnumSchema<XAmzTargetCreateMatchmakingRuleSet> =
  s.enumOf<XAmzTargetCreateMatchmakingRuleSet>(XAmzTargetCreateMatchmakingRuleSet);
