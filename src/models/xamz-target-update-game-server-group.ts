import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateGameServerGroup = {
  GameLiftUpdateGameServerGroup: "GameLift.UpdateGameServerGroup",
} as const;
export type XAmzTargetUpdateGameServerGroup =
  | (typeof XAmzTargetUpdateGameServerGroup)[keyof typeof XAmzTargetUpdateGameServerGroup]
  | (string & {});

export const xAmzTargetUpdateGameServerGroupSchema: EnumSchema<XAmzTargetUpdateGameServerGroup> =
  s.enumOf<XAmzTargetUpdateGameServerGroup>(XAmzTargetUpdateGameServerGroup);
