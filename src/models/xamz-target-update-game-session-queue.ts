import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateGameSessionQueue = {
  GameLiftUpdateGameSessionQueue: "GameLift.UpdateGameSessionQueue",
} as const;
export type XAmzTargetUpdateGameSessionQueue =
  | (typeof XAmzTargetUpdateGameSessionQueue)[keyof typeof XAmzTargetUpdateGameSessionQueue]
  | (string & {});

export const xAmzTargetUpdateGameSessionQueueSchema: EnumSchema<XAmzTargetUpdateGameSessionQueue> =
  s.enumOf<XAmzTargetUpdateGameSessionQueue>(XAmzTargetUpdateGameSessionQueue);
