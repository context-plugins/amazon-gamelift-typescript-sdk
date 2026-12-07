import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAlias = {
  GameLiftUpdateAlias: "GameLift.UpdateAlias",
} as const;
export type XAmzTargetUpdateAlias =
  | (typeof XAmzTargetUpdateAlias)[keyof typeof XAmzTargetUpdateAlias]
  | (string & {});

export const xAmzTargetUpdateAliasSchema: EnumSchema<XAmzTargetUpdateAlias> =
  s.enumOf<XAmzTargetUpdateAlias>(XAmzTargetUpdateAlias);
