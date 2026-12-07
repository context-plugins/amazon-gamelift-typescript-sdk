import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of operating system on the compute resource. Amazon Linux 2 (AL2) will reach end of
 * support on 6/30/2026. See more details in the Amazon Linux 2 FAQs. For game servers that are
 * hosted on AL2 and use server SDK version 4.x for Amazon GameLift Servers, first update the game
 * server build to server SDK 5.x, and then deploy to AL2023 instances. See Migrate to server SDK
 * version 5.
 */
export const OperatingSystemCompute = {
  Windows2012: "WINDOWS_2012",
  AmazonLinux: "AMAZON_LINUX",
  AmazonLinux2: "AMAZON_LINUX_2",
  Windows2016: "WINDOWS_2016",
  AmazonLinux2023: "AMAZON_LINUX_2023",
  Windows2022: "WINDOWS_2022",
} as const;
export type OperatingSystemCompute =
  | (typeof OperatingSystemCompute)[keyof typeof OperatingSystemCompute]
  | (string & {});

export const operatingSystemComputeSchema: EnumSchema<OperatingSystemCompute> =
  s.enumOf<OperatingSystemCompute>(OperatingSystemCompute);
