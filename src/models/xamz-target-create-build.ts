import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateBuild = {
  GameLiftCreateBuild: "GameLift.CreateBuild",
} as const;
export type XAmzTargetCreateBuild =
  | (typeof XAmzTargetCreateBuild)[keyof typeof XAmzTargetCreateBuild]
  | (string & {});

export const xAmzTargetCreateBuildSchema: EnumSchema<XAmzTargetCreateBuild> =
  s.enumOf<XAmzTargetCreateBuild>(XAmzTargetCreateBuild);
