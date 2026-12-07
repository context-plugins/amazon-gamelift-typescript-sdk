import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetGameSessionLogUrl = {
  GameLiftGetGameSessionLogUrl: "GameLift.GetGameSessionLogUrl",
} as const;
export type XAmzTargetGetGameSessionLogUrl =
  | (typeof XAmzTargetGetGameSessionLogUrl)[keyof typeof XAmzTargetGetGameSessionLogUrl]
  | (string & {});

export const xAmzTargetGetGameSessionLogUrlSchema: EnumSchema<XAmzTargetGetGameSessionLogUrl> =
  s.enumOf<XAmzTargetGetGameSessionLogUrl>(XAmzTargetGetGameSessionLogUrl);
