import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePlayerSession = {
  GameLiftCreatePlayerSession: "GameLift.CreatePlayerSession",
} as const;
export type XAmzTargetCreatePlayerSession =
  | (typeof XAmzTargetCreatePlayerSession)[keyof typeof XAmzTargetCreatePlayerSession]
  | (string & {});

export const xAmzTargetCreatePlayerSessionSchema: EnumSchema<XAmzTargetCreatePlayerSession> =
  s.enumOf<XAmzTargetCreatePlayerSession>(XAmzTargetCreatePlayerSession);
