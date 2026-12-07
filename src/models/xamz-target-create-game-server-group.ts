import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateGameServerGroup = {
  GameLiftCreateGameServerGroup: "GameLift.CreateGameServerGroup",
} as const;
export type XAmzTargetCreateGameServerGroup =
  | (typeof XAmzTargetCreateGameServerGroup)[keyof typeof XAmzTargetCreateGameServerGroup]
  | (string & {});

export const xAmzTargetCreateGameServerGroupSchema: EnumSchema<XAmzTargetCreateGameServerGroup> =
  s.enumOf<XAmzTargetCreateGameServerGroup>(XAmzTargetCreateGameServerGroup);
