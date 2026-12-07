import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operating system of the fleet's computing resources. A fleet's operating system is determined
 * by the OS of the build or script that is deployed on this fleet. This attribute is used with
 * fleets where ComputeType is EC2. Amazon Linux 2 (AL2) will reach end of support on 6/30/2026. See
 * more details in the Amazon Linux 2 FAQs. For game servers that are hosted on AL2 and use server
 * SDK version 4.x for Amazon GameLift Servers, first update the game server build to server SDK
 * 5.x, and then deploy to AL2023 instances. See Migrate to server SDK version 5.
 */
export const OperatingSystemFleetAttributes = {
  Windows2012: "WINDOWS_2012",
  AmazonLinux: "AMAZON_LINUX",
  AmazonLinux2: "AMAZON_LINUX_2",
  Windows2016: "WINDOWS_2016",
  AmazonLinux2023: "AMAZON_LINUX_2023",
  Windows2022: "WINDOWS_2022",
} as const;
export type OperatingSystemFleetAttributes =
  | (typeof OperatingSystemFleetAttributes)[keyof typeof OperatingSystemFleetAttributes]
  | (string & {});

export const operatingSystemFleetAttributesSchema: EnumSchema<OperatingSystemFleetAttributes> =
  s.enumOf<OperatingSystemFleetAttributes>(OperatingSystemFleetAttributes);
