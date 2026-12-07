import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonGameLiftContainerFleetApi = {
  GameLiftCreateContainerFleet: "GameLift.CreateContainerFleet",
} as const;
export type XAmzTargetAmazonGameLiftContainerFleetApi =
  | (typeof XAmzTargetAmazonGameLiftContainerFleetApi)[keyof typeof XAmzTargetAmazonGameLiftContainerFleetApi]
  | (string & {});

export const xAmzTargetAmazonGameLiftContainerFleetApiSchema: EnumSchema<XAmzTargetAmazonGameLiftContainerFleetApi> =
  s.enumOf<XAmzTargetAmazonGameLiftContainerFleetApi>(XAmzTargetAmazonGameLiftContainerFleetApi);
