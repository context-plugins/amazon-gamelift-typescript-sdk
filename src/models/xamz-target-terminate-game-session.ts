import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTerminateGameSession = {
  GameLiftTerminateGameSession: "GameLift.TerminateGameSession",
} as const;
export type XAmzTargetTerminateGameSession =
  | (typeof XAmzTargetTerminateGameSession)[keyof typeof XAmzTargetTerminateGameSession]
  | (string & {});

export const xAmzTargetTerminateGameSessionSchema: EnumSchema<XAmzTargetTerminateGameSession> =
  s.enumOf<XAmzTargetTerminateGameSession>(XAmzTargetTerminateGameSession);
