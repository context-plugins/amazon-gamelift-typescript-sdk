import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateGameSessionQueue = {
  GameLiftCreateGameSessionQueue: "GameLift.CreateGameSessionQueue",
} as const;
export type XAmzTargetCreateGameSessionQueue =
  | (typeof XAmzTargetCreateGameSessionQueue)[keyof typeof XAmzTargetCreateGameSessionQueue]
  | (string & {});

export const xAmzTargetCreateGameSessionQueueSchema: EnumSchema<XAmzTargetCreateGameSessionQueue> =
  s.enumOf<XAmzTargetCreateGameSessionQueue>(XAmzTargetCreateGameSessionQueue);
