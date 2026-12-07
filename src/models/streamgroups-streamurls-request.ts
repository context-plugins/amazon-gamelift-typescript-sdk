import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayConfigurationSchema, type DisplayConfiguration } from "./display-configuration.js";

export type StreamgroupsStreamurlsRequest = {
  /**
   * An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource. Example
   * ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example ID:
   * a-9ZY8X7Wv6. This application must be associated with the stream group.
   */
  applicationIdentifier: string;
  /**
   * The data transport protocol for the stream session. Amazon GameLift Streams supports WebRTC.
   *
   * @default "WebRTC"
   */
  protocol?: "WebRTC";
  /**
   * The number of minutes after creation that the stream URL remains valid. After this period, the
   * status of the stream URL changes to EXPIRED and it can no longer start stream sessions. The
   * minimum is 1 minute. For the maximum, see Regions, quotas, and limitations in the Amazon
   * GameLift Streams Developer Guide.
   */
  urlExpiresAfterMinutes: number;
  /**
   * The maximum number of times the stream URL can start a stream session. Each successful use
   * reduces the remaining uses by one. The minimum is 1, and the default is 1. For the maximum, see
   * Regions, quotas, and limitations in the Amazon GameLift Streams Developer Guide.
   */
  usageLimit?: number;
  /** A descriptive label for the stream URL. */
  description?: string;
  /**
   * A list of locations, in order of preference, where Amazon GameLift Streams can place the stream
   * session. Specify each location by its Amazon Web Services Region code, for example us-east-1.
   * For a complete list of locations that Amazon GameLift Streams supports, refer to Regions,
   * quotas, and limitations in the Amazon GameLift Streams Developer Guide.
   */
  locations: string[];
  /**
   * The maximum length of time, in seconds, that a stream session started from this stream URL can
   * run. Valid values are 1-86400 seconds (1 second to 24 hours). The default is 43200 seconds (12
   * hours).
   */
  sessionLengthSeconds?: number;
  /**
   * A list of CLI arguments that are sent to the streaming server when a stream session launches.
   * You can use this to configure the application or stream session details. You can also provide
   * custom arguments that Amazon GameLift Streams passes to your game client.
   * AdditionalEnvironmentVariables and AdditionalLaunchArgs have similar purposes.
   * AdditionalEnvironmentVariables passes data using environment variables; while
   * AdditionalLaunchArgs passes data using command-line arguments.
   */
  additionalLaunchArgs?: string[];
  /**
   * A set of options that you can use to control the stream session runtime environment, expressed
   * as a set of key-value pairs. You can use this to configure the application or stream session
   * details. You can also provide custom environment variables that Amazon GameLift Streams passes
   * to your game client. If you want to debug your application with environment variables, we
   * recommend that you do so in a local environment outside of Amazon GameLift Streams. For more
   * information, refer to the Compatibility Guidance in the troubleshooting section of the
   * Developer Guide. AdditionalEnvironmentVariables
   */
  additionalEnvironmentVariables?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that Amazon GameLift Streams assumes during
   * stream sessions started from this stream URL. For more information, see Provide AWS credentials
   * to your streaming application in the Amazon GameLift Streams Developer Guide.
   */
  roleArn?: string;
  displayConfiguration?: DisplayConfiguration;
  /**
   * A unique, case-sensitive identifier that you provide to ensure this request is idempotent. If
   * you retry a request with the same ClientToken, Amazon GameLift Streams returns the original
   * response without performing the operation again.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamgroupsStreamurlsRequestSchema: Schema<StreamgroupsStreamurlsRequest> =
  s.object<StreamgroupsStreamurlsRequest>(
    {
      applicationIdentifier: s.string(),
      protocol: s.defaulted(s.literal("WebRTC"), "WebRTC"),
      urlExpiresAfterMinutes: s.int(),
      usageLimit: s.optional(s.int()),
      description: s.optional(s.string()),
      locations: s.array(s.string()),
      sessionLengthSeconds: s.optional(s.int()),
      additionalLaunchArgs: s.optional(s.array(s.string())),
      additionalEnvironmentVariables: s.optional(s.record(s.string(), s.string())),
      roleArn: s.optional(s.string()),
      displayConfiguration: s.optional(s.lazy(() => displayConfigurationSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        applicationIdentifier: "ApplicationIdentifier",
        protocol: "Protocol",
        urlExpiresAfterMinutes: "UrlExpiresAfterMinutes",
        usageLimit: "UsageLimit",
        description: "Description",
        locations: "Locations",
        sessionLengthSeconds: "SessionLengthSeconds",
        additionalLaunchArgs: "AdditionalLaunchArgs",
        additionalEnvironmentVariables: "AdditionalEnvironmentVariables",
        roleArn: "RoleArn",
        displayConfiguration: "DisplayConfiguration",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
