import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateAlias = {
  GameLiftCreateAlias: "GameLift.CreateAlias",
} as const;
export type XAmzTargetCreateAlias =
  | (typeof XAmzTargetCreateAlias)[keyof typeof XAmzTargetCreateAlias]
  | (string & {});

export const xAmzTargetCreateAliasSchema: EnumSchema<XAmzTargetCreateAlias> =
  s.enumOf<XAmzTargetCreateAlias>(XAmzTargetCreateAlias);
