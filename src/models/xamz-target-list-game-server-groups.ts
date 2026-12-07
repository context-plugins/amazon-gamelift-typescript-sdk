import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListGameServerGroups = {
  GameLiftListGameServerGroups: "GameLift.ListGameServerGroups",
} as const;
export type XAmzTargetListGameServerGroups =
  | (typeof XAmzTargetListGameServerGroups)[keyof typeof XAmzTargetListGameServerGroups]
  | (string & {});

export const xAmzTargetListGameServerGroupsSchema: EnumSchema<XAmzTargetListGameServerGroups> =
  s.enumOf<XAmzTargetListGameServerGroups>(XAmzTargetListGameServerGroups);
