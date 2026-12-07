import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateBuild = {
  GameLiftUpdateBuild: "GameLift.UpdateBuild",
} as const;
export type XAmzTargetUpdateBuild =
  | (typeof XAmzTargetUpdateBuild)[keyof typeof XAmzTargetUpdateBuild]
  | (string & {});

export const xAmzTargetUpdateBuildSchema: EnumSchema<XAmzTargetUpdateBuild> =
  s.enumOf<XAmzTargetUpdateBuild>(XAmzTargetUpdateBuild);
