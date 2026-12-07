import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateGameSession = {
  GameLiftCreateGameSession: "GameLift.CreateGameSession",
} as const;
export type XAmzTargetCreateGameSession =
  | (typeof XAmzTargetCreateGameSession)[keyof typeof XAmzTargetCreateGameSession]
  | (string & {});

export const xAmzTargetCreateGameSessionSchema: EnumSchema<XAmzTargetCreateGameSession> =
  s.enumOf<XAmzTargetCreateGameSession>(XAmzTargetCreateGameSession);
