import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Operating system that is running on this EC2 instance. Amazon Linux 2 (AL2) will reach end of
 * support on 6/30/2026. See more details in the Amazon Linux 2 FAQs. For game servers that are
 * hosted on AL2 and use server SDK version 4.x for Amazon GameLift Servers, first update the game
 * server build to server SDK 5.x, and then deploy to AL2023 instances. See Migrate to server SDK
 * version 5.
 */
export const OperatingSystemInstance = {
  Windows2012: "WINDOWS_2012",
  AmazonLinux: "AMAZON_LINUX",
  AmazonLinux2: "AMAZON_LINUX_2",
  Windows2016: "WINDOWS_2016",
  AmazonLinux2023: "AMAZON_LINUX_2023",
  Windows2022: "WINDOWS_2022",
} as const;
export type OperatingSystemInstance =
  | (typeof OperatingSystemInstance)[keyof typeof OperatingSystemInstance]
  | (string & {});

export const operatingSystemInstanceSchema: EnumSchema<OperatingSystemInstance> =
  s.enumOf<OperatingSystemInstance>(OperatingSystemInstance);
