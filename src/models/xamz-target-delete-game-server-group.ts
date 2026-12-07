import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteGameServerGroup = {
  GameLiftDeleteGameServerGroup: "GameLift.DeleteGameServerGroup",
} as const;
export type XAmzTargetDeleteGameServerGroup =
  | (typeof XAmzTargetDeleteGameServerGroup)[keyof typeof XAmzTargetDeleteGameServerGroup]
  | (string & {});

export const xAmzTargetDeleteGameServerGroupSchema: EnumSchema<XAmzTargetDeleteGameServerGroup> =
  s.enumOf<XAmzTargetDeleteGameServerGroup>(XAmzTargetDeleteGameServerGroup);
