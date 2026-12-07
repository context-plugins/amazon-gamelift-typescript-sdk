import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartMatchmaking = {
  GameLiftStartMatchmaking: "GameLift.StartMatchmaking",
} as const;
export type XAmzTargetStartMatchmaking =
  | (typeof XAmzTargetStartMatchmaking)[keyof typeof XAmzTargetStartMatchmaking]
  | (string & {});

export const xAmzTargetStartMatchmakingSchema: EnumSchema<XAmzTargetStartMatchmaking> =
  s.enumOf<XAmzTargetStartMatchmaking>(XAmzTargetStartMatchmaking);
