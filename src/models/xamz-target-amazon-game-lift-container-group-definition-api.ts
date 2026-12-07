import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonGameLiftContainerGroupDefinitionApi = {
  GameLiftCreateContainerGroupDefinition: "GameLift.CreateContainerGroupDefinition",
} as const;
export type XAmzTargetAmazonGameLiftContainerGroupDefinitionApi =
  | (typeof XAmzTargetAmazonGameLiftContainerGroupDefinitionApi)[keyof typeof XAmzTargetAmazonGameLiftContainerGroupDefinitionApi]
  | (string & {});

export const xAmzTargetAmazonGameLiftContainerGroupDefinitionApiSchema: EnumSchema<XAmzTargetAmazonGameLiftContainerGroupDefinitionApi> =
  s.enumOf<XAmzTargetAmazonGameLiftContainerGroupDefinitionApi>(
    XAmzTargetAmazonGameLiftContainerGroupDefinitionApi,
  );
