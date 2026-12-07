import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSuspendGameServerGroup = {
  GameLiftSuspendGameServerGroup: "GameLift.SuspendGameServerGroup",
} as const;
export type XAmzTargetSuspendGameServerGroup =
  | (typeof XAmzTargetSuspendGameServerGroup)[keyof typeof XAmzTargetSuspendGameServerGroup]
  | (string & {});

export const xAmzTargetSuspendGameServerGroupSchema: EnumSchema<XAmzTargetSuspendGameServerGroup> =
  s.enumOf<XAmzTargetSuspendGameServerGroup>(XAmzTargetSuspendGameServerGroup);
