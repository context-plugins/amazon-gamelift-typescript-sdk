import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopMatchmaking = {
  GameLiftStopMatchmaking: "GameLift.StopMatchmaking",
} as const;
export type XAmzTargetStopMatchmaking =
  | (typeof XAmzTargetStopMatchmaking)[keyof typeof XAmzTargetStopMatchmaking]
  | (string & {});

export const xAmzTargetStopMatchmakingSchema: EnumSchema<XAmzTargetStopMatchmaking> =
  s.enumOf<XAmzTargetStopMatchmaking>(XAmzTargetStopMatchmaking);
