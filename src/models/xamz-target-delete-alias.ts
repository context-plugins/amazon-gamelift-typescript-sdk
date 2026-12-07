import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAlias = {
  GameLiftDeleteAlias: "GameLift.DeleteAlias",
} as const;
export type XAmzTargetDeleteAlias =
  | (typeof XAmzTargetDeleteAlias)[keyof typeof XAmzTargetDeleteAlias]
  | (string & {});

export const xAmzTargetDeleteAliasSchema: EnumSchema<XAmzTargetDeleteAlias> =
  s.enumOf<XAmzTargetDeleteAlias>(XAmzTargetDeleteAlias);
