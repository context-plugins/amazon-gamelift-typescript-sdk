import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFleets = {
  GameLiftListFleets: "GameLift.ListFleets",
} as const;
export type XAmzTargetListFleets =
  | (typeof XAmzTargetListFleets)[keyof typeof XAmzTargetListFleets]
  | (string & {});

export const xAmzTargetListFleetsSchema: EnumSchema<XAmzTargetListFleets> =
  s.enumOf<XAmzTargetListFleets>(XAmzTargetListFleets);
