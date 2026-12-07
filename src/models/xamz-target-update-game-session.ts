import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateGameSession = {
  GameLiftUpdateGameSession: "GameLift.UpdateGameSession",
} as const;
export type XAmzTargetUpdateGameSession =
  | (typeof XAmzTargetUpdateGameSession)[keyof typeof XAmzTargetUpdateGameSession]
  | (string & {});

export const xAmzTargetUpdateGameSessionSchema: EnumSchema<XAmzTargetUpdateGameSession> =
  s.enumOf<XAmzTargetUpdateGameSession>(XAmzTargetUpdateGameSession);
