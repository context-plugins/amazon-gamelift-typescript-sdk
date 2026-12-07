import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSearchGameSessions = {
  GameLiftSearchGameSessions: "GameLift.SearchGameSessions",
} as const;
export type XAmzTargetSearchGameSessions =
  | (typeof XAmzTargetSearchGameSessions)[keyof typeof XAmzTargetSearchGameSessions]
  | (string & {});

export const xAmzTargetSearchGameSessionsSchema: EnumSchema<XAmzTargetSearchGameSessions> =
  s.enumOf<XAmzTargetSearchGameSessions>(XAmzTargetSearchGameSessions);
