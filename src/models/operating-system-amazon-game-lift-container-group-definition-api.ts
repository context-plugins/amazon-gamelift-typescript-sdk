import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The platform that all containers in the container group definition run on. Amazon Linux 2 (AL2)
 * will reach end of support on 6/30/2026. See more details in the Amazon Linux 2 FAQs. For game
 * servers that are hosted on AL2 and use server SDK version 4.x for Amazon GameLift Servers, first
 * update the game server build to server SDK 5.x, and then deploy to AL2023 instances. See Migrate
 * to server SDK version 5.
 */
export const OperatingSystemAmazonGameLiftContainerGroupDefinitionApi = {
  AmazonLinux2023: "AMAZON_LINUX_2023",
} as const;
export type OperatingSystemAmazonGameLiftContainerGroupDefinitionApi =
  | (typeof OperatingSystemAmazonGameLiftContainerGroupDefinitionApi)[keyof typeof OperatingSystemAmazonGameLiftContainerGroupDefinitionApi]
  | (string & {});

export const operatingSystemAmazonGameLiftContainerGroupDefinitionApiSchema: EnumSchema<OperatingSystemAmazonGameLiftContainerGroupDefinitionApi> =
  s.enumOf<OperatingSystemAmazonGameLiftContainerGroupDefinitionApi>(
    OperatingSystemAmazonGameLiftContainerGroupDefinitionApi,
  );
