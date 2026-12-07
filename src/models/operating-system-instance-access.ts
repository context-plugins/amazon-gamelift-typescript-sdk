import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Operating system that is running on the instance. */
export const OperatingSystemInstanceAccess = {
  Windows2012: "WINDOWS_2012",
  AmazonLinux: "AMAZON_LINUX",
  AmazonLinux2: "AMAZON_LINUX_2",
  Windows2016: "WINDOWS_2016",
  AmazonLinux2023: "AMAZON_LINUX_2023",
  Windows2022: "WINDOWS_2022",
} as const;
export type OperatingSystemInstanceAccess =
  | (typeof OperatingSystemInstanceAccess)[keyof typeof OperatingSystemInstanceAccess]
  | (string & {});

export const operatingSystemInstanceAccessSchema: EnumSchema<OperatingSystemInstanceAccess> =
  s.enumOf<OperatingSystemInstanceAccess>(OperatingSystemInstanceAccess);
