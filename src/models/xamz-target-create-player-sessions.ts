import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePlayerSessions = {
  GameLiftCreatePlayerSessions: "GameLift.CreatePlayerSessions",
} as const;
export type XAmzTargetCreatePlayerSessions =
  | (typeof XAmzTargetCreatePlayerSessions)[keyof typeof XAmzTargetCreatePlayerSessions]
  | (string & {});

export const xAmzTargetCreatePlayerSessionsSchema: EnumSchema<XAmzTargetCreatePlayerSessions> =
  s.enumOf<XAmzTargetCreatePlayerSessions>(XAmzTargetCreatePlayerSessions);
