import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartGameSessionPlacement = {
  GameLiftStartGameSessionPlacement: "GameLift.StartGameSessionPlacement",
} as const;
export type XAmzTargetStartGameSessionPlacement =
  | (typeof XAmzTargetStartGameSessionPlacement)[keyof typeof XAmzTargetStartGameSessionPlacement]
  | (string & {});

export const xAmzTargetStartGameSessionPlacementSchema: EnumSchema<XAmzTargetStartGameSessionPlacement> =
  s.enumOf<XAmzTargetStartGameSessionPlacement>(XAmzTargetStartGameSessionPlacement);
