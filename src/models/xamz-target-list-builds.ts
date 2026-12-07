import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBuilds = {
  GameLiftListBuilds: "GameLift.ListBuilds",
} as const;
export type XAmzTargetListBuilds =
  | (typeof XAmzTargetListBuilds)[keyof typeof XAmzTargetListBuilds]
  | (string & {});

export const xAmzTargetListBuildsSchema: EnumSchema<XAmzTargetListBuilds> =
  s.enumOf<XAmzTargetListBuilds>(XAmzTargetListBuilds);
