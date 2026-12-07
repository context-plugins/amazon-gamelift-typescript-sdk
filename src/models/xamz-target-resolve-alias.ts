import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetResolveAlias = {
  GameLiftResolveAlias: "GameLift.ResolveAlias",
} as const;
export type XAmzTargetResolveAlias =
  | (typeof XAmzTargetResolveAlias)[keyof typeof XAmzTargetResolveAlias]
  | (string & {});

export const xAmzTargetResolveAliasSchema: EnumSchema<XAmzTargetResolveAlias> =
  s.enumOf<XAmzTargetResolveAlias>(XAmzTargetResolveAlias);
