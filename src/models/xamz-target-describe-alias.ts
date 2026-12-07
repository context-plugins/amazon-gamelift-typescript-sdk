import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAlias = {
  GameLiftDescribeAlias: "GameLift.DescribeAlias",
} as const;
export type XAmzTargetDescribeAlias =
  | (typeof XAmzTargetDescribeAlias)[keyof typeof XAmzTargetDescribeAlias]
  | (string & {});

export const xAmzTargetDescribeAliasSchema: EnumSchema<XAmzTargetDescribeAlias> =
  s.enumOf<XAmzTargetDescribeAlias>(XAmzTargetDescribeAlias);
