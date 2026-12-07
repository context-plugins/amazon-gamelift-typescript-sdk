import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartMatchBackfill = {
  GameLiftStartMatchBackfill: "GameLift.StartMatchBackfill",
} as const;
export type XAmzTargetStartMatchBackfill =
  | (typeof XAmzTargetStartMatchBackfill)[keyof typeof XAmzTargetStartMatchBackfill]
  | (string & {});

export const xAmzTargetStartMatchBackfillSchema: EnumSchema<XAmzTargetStartMatchBackfill> =
  s.enumOf<XAmzTargetStartMatchBackfill>(XAmzTargetStartMatchBackfill);
