import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logDestinationSchema, type LogDestination } from "./log-destination.js";

export type LogDeliveryDestination = {
  /**
   * The type of Amazon Web Services resource that receives the game session placement insight logs.
   * This value is required. Valid values are: CLOUDWATCH -- an Amazon CloudWatch Logs log group. S3
   * -- an Amazon S3 bucket. FIREHOSE -- an Amazon Data Firehose delivery stream.
   */
  logDestination: LogDestination;
  /**
   * The Amazon Resource Name (ARN) of the resource that receives the game session placement insight
   * logs. This resource must match the type that you specify in LogDestination. This value is
   * required for FIREHOSE destinations. For CLOUDWATCH and S3, you can omit this value; Amazon
   * GameLift Servers then creates a destination resource of the specified type on your behalf.
   */
  destinationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logDeliveryDestinationSchema: Schema<LogDeliveryDestination> = s.object<LogDeliveryDestination>(
  {
    logDestination: logDestinationSchema,
    destinationArn: s.optional(s.string()),
    _keysMap: {
      logDestination: "LogDestination",
      destinationArn: "DestinationArn",
    },
  },
  { additionalProperties: s.json() },
);
