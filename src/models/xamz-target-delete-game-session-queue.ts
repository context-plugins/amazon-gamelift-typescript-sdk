import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteGameSessionQueue = {
  GameLiftDeleteGameSessionQueue: "GameLift.DeleteGameSessionQueue",
} as const;
export type XAmzTargetDeleteGameSessionQueue =
  | (typeof XAmzTargetDeleteGameSessionQueue)[keyof typeof XAmzTargetDeleteGameSessionQueue]
  | (string & {});

export const xAmzTargetDeleteGameSessionQueueSchema: EnumSchema<XAmzTargetDeleteGameSessionQueue> =
  s.enumOf<XAmzTargetDeleteGameSessionQueue>(XAmzTargetDeleteGameSessionQueue);
