import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi = {
  TotalVcpuLimit: "TOTAL_VCPU_LIMIT",
} as const;
export type RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi =
  | (typeof RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi)[keyof typeof RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi]
  | (string & {});

export const removeAttributeAmazonGameLiftContainerGroupDefinitionApiSchema: EnumSchema<RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi> =
  s.enumOf<RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi>(
    RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi,
  );
