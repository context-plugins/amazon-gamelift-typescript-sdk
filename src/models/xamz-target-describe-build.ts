import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeBuild = {
  GameLiftDescribeBuild: "GameLift.DescribeBuild",
} as const;
export type XAmzTargetDescribeBuild =
  | (typeof XAmzTargetDescribeBuild)[keyof typeof XAmzTargetDescribeBuild]
  | (string & {});

export const xAmzTargetDescribeBuildSchema: EnumSchema<XAmzTargetDescribeBuild> =
  s.enumOf<XAmzTargetDescribeBuild>(XAmzTargetDescribeBuild);
