import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRuntimeConfiguration = {
  GameLiftUpdateRuntimeConfiguration: "GameLift.UpdateRuntimeConfiguration",
} as const;
export type XAmzTargetUpdateRuntimeConfiguration =
  | (typeof XAmzTargetUpdateRuntimeConfiguration)[keyof typeof XAmzTargetUpdateRuntimeConfiguration]
  | (string & {});

export const xAmzTargetUpdateRuntimeConfigurationSchema: EnumSchema<XAmzTargetUpdateRuntimeConfiguration> =
  s.enumOf<XAmzTargetUpdateRuntimeConfiguration>(XAmzTargetUpdateRuntimeConfiguration);
