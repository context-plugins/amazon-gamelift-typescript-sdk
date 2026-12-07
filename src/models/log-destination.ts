import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of Amazon Web Services resource that receives the game session placement insight logs.
 * This value is required. Valid values are: CLOUDWATCH -- an Amazon CloudWatch Logs log group. S3
 * -- an Amazon S3 bucket. FIREHOSE -- an Amazon Data Firehose delivery stream.
 */
export const LogDestination = {
  Cloudwatch: "CLOUDWATCH",
  S3: "S3",
  Firehose: "FIREHOSE",
} as const;
export type LogDestination = (typeof LogDestination)[keyof typeof LogDestination] | (string & {});

export const logDestinationSchema: EnumSchema<LogDestination> = s.enumOf<LogDestination>(LogDestination);
