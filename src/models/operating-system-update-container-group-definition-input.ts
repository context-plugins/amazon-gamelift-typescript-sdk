import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The platform that all containers in the group use. Containers in a group must run on the same
 * operating system. Amazon Linux 2 (AL2) will reach end of support on 6/30/2026. See more details
 * in the Amazon Linux 2 FAQs. For game servers that are hosted on AL2 and use server SDK version
 * 4.x for Amazon GameLift Servers, first update the game server build to server SDK 5.x, and then
 * deploy to AL2023 instances. See Migrate to server SDK version 5.
 */
export const OperatingSystemUpdateContainerGroupDefinitionInput = {
  AmazonLinux2023: "AMAZON_LINUX_2023",
} as const;
export type OperatingSystemUpdateContainerGroupDefinitionInput =
  | (typeof OperatingSystemUpdateContainerGroupDefinitionInput)[keyof typeof OperatingSystemUpdateContainerGroupDefinitionInput]
  | (string & {});

export const operatingSystemUpdateContainerGroupDefinitionInputSchema: EnumSchema<OperatingSystemUpdateContainerGroupDefinitionInput> =
  s.enumOf<OperatingSystemUpdateContainerGroupDefinitionInput>(
    OperatingSystemUpdateContainerGroupDefinitionInput,
  );
