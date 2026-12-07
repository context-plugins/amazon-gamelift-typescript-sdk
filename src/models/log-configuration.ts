import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logDestinationAmazonGameLiftContainerFleetApiSchema,
  type LogDestinationAmazonGameLiftContainerFleetApi,
} from "./log-destination-amazon-game-lift-container-fleet-api.js";

export type LogConfiguration = {
  /**
   * The type of log collection to use for a fleet. CLOUDWATCH -- (default value) Send logs to an
   * Amazon CloudWatch log group that you define. Each container emits a log stream, which is
   * organized in the log group. S3 -- Store logs in an Amazon S3 bucket that you define. This
   * bucket must reside in the fleet's home Amazon Web Services Region. NONE -- Don't collect
   * container logs.
   */
  logDestination?: LogDestinationAmazonGameLiftContainerFleetApi;
  /** If log destination is S3, logs are sent to the specified Amazon S3 bucket name. */
  s3BucketName?: string;
  /**
   * If log destination is CLOUDWATCH, logs are sent to the specified log group in Amazon
   * CloudWatch.
   */
  logGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logConfigurationSchema: Schema<LogConfiguration> = s.object<LogConfiguration>(
  {
    logDestination: s.optional(s.lazy(() => logDestinationAmazonGameLiftContainerFleetApiSchema)),
    s3BucketName: s.optional(s.string()),
    logGroupArn: s.optional(s.string()),
    _keysMap: {
      logDestination: "LogDestination",
      s3BucketName: "S3BucketName",
      logGroupArn: "LogGroupArn",
    },
  },
  { additionalProperties: s.json() },
);
