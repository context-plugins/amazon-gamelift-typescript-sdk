import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBuild = {
  GameLiftDeleteBuild: "GameLift.DeleteBuild",
} as const;
export type XAmzTargetDeleteBuild =
  | (typeof XAmzTargetDeleteBuild)[keyof typeof XAmzTargetDeleteBuild]
  | (string & {});

export const xAmzTargetDeleteBuildSchema: EnumSchema<XAmzTargetDeleteBuild> =
  s.enumOf<XAmzTargetDeleteBuild>(XAmzTargetDeleteBuild);
