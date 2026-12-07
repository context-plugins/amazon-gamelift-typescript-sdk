import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopGameSessionPlacement = {
  GameLiftStopGameSessionPlacement: "GameLift.StopGameSessionPlacement",
} as const;
export type XAmzTargetStopGameSessionPlacement =
  | (typeof XAmzTargetStopGameSessionPlacement)[keyof typeof XAmzTargetStopGameSessionPlacement]
  | (string & {});

export const xAmzTargetStopGameSessionPlacementSchema: EnumSchema<XAmzTargetStopGameSessionPlacement> =
  s.enumOf<XAmzTargetStopGameSessionPlacement>(XAmzTargetStopGameSessionPlacement);
