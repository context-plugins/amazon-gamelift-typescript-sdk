import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operating system that your game server binaries run on. This value determines the type of
 * fleet resources that you use for this build. If your game build contains multiple executables,
 * they all must run on the same operating system. You must specify a valid operating system in this
 * request. There is no default value. You can't change a build's operating system later. Amazon
 * Linux 2 (AL2) will reach end of support on 6/30/2026. See more details in the Amazon Linux 2
 * FAQs. For game servers that are hosted on AL2 and use server SDK version 4.x for Amazon GameLift
 * Servers, first update the gam
 */
export const OperatingSystemCreateBuildInput = {
  Windows2012: "WINDOWS_2012",
  AmazonLinux: "AMAZON_LINUX",
  AmazonLinux2: "AMAZON_LINUX_2",
  Windows2016: "WINDOWS_2016",
  AmazonLinux2023: "AMAZON_LINUX_2023",
  Windows2022: "WINDOWS_2022",
} as const;
export type OperatingSystemCreateBuildInput =
  | (typeof OperatingSystemCreateBuildInput)[keyof typeof OperatingSystemCreateBuildInput]
  | (string & {});

export const operatingSystemCreateBuildInputSchema: EnumSchema<OperatingSystemCreateBuildInput> =
  s.enumOf<OperatingSystemCreateBuildInput>(OperatingSystemCreateBuildInput);
