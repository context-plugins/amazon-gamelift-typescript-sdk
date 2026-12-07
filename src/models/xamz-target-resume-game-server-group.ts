import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetResumeGameServerGroup = {
  GameLiftResumeGameServerGroup: "GameLift.ResumeGameServerGroup",
} as const;
export type XAmzTargetResumeGameServerGroup =
  | (typeof XAmzTargetResumeGameServerGroup)[keyof typeof XAmzTargetResumeGameServerGroup]
  | (string & {});

export const xAmzTargetResumeGameServerGroupSchema: EnumSchema<XAmzTargetResumeGameServerGroup> =
  s.enumOf<XAmzTargetResumeGameServerGroup>(XAmzTargetResumeGameServerGroup);
