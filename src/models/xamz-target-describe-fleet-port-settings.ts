import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetPortSettings = {
  GameLiftDescribeFleetPortSettings: "GameLift.DescribeFleetPortSettings",
} as const;
export type XAmzTargetDescribeFleetPortSettings =
  | (typeof XAmzTargetDescribeFleetPortSettings)[keyof typeof XAmzTargetDescribeFleetPortSettings]
  | (string & {});

export const xAmzTargetDescribeFleetPortSettingsSchema: EnumSchema<XAmzTargetDescribeFleetPortSettings> =
  s.enumOf<XAmzTargetDescribeFleetPortSettings>(XAmzTargetDescribeFleetPortSettings);
