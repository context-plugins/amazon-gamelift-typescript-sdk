import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetValidateMatchmakingRuleSet = {
  GameLiftValidateMatchmakingRuleSet: "GameLift.ValidateMatchmakingRuleSet",
} as const;
export type XAmzTargetValidateMatchmakingRuleSet =
  | (typeof XAmzTargetValidateMatchmakingRuleSet)[keyof typeof XAmzTargetValidateMatchmakingRuleSet]
  | (string & {});

export const xAmzTargetValidateMatchmakingRuleSetSchema: EnumSchema<XAmzTargetValidateMatchmakingRuleSet> =
  s.enumOf<XAmzTargetValidateMatchmakingRuleSet>(XAmzTargetValidateMatchmakingRuleSet);
