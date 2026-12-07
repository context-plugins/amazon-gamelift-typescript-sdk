import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayConfigurationSchema, type DisplayConfiguration } from "./display-configuration.js";
import {
  performanceStatsConfigurationSchema,
  type PerformanceStatsConfiguration,
} from "./performance-stats-configuration.js";

export type StreamgroupsStreamsessionsRequest = {
  /**
   * A unique identifier that represents a client request. The request is idempotent, which ensures
   * that an API request completes only once. When users send a request, Amazon GameLift Streams
   * automatically populates this field.
   */
  clientToken?: string;
  /** A human-readable label for the stream session. You can update this value later. */
  description?: string;
  /** The data transport protocol to use for the stream session. @default "WebRTC" */
  protocol?: "WebRTC";
  /**
   * A WebRTC ICE offer string to use when initializing a WebRTC connection. Typically, the offer is
   * a very long JSON string. Provide the string as a text value in quotes. Amazon GameLift Streams
   * also supports setting the field to "NO_CLIENT_CONNECTION". This will create a session without
   * needing any browser request or Web SDK integration. The session starts up as usual and waits
   * for a reconnection from a browser, which is accomplished using CreateStreamSessionConnection.
   */
  signalRequest: string;
  /**
   * An Amazon Resource Name (ARN) or ID that uniquely identifies the application resource. Example
   * ARN: arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6. Example ID:
   * a-9ZY8X7Wv6.
   */
  applicationIdentifier: string;
  /** An opaque, unique identifier for an end-user, defined by the developer. */
  userId?: string;
  /**
   * A list of locations, in order of priority, where you want Amazon GameLift Streams to start a
   * stream from. For example, us-east-1. Amazon GameLift Streams selects the location with the next
   * available capacity to start a single stream session in. If this value is empty, Amazon GameLift
   * Streams attempts to start a stream session in the primary location. For a complete list of
   * locations that Amazon GameLift Streams supports, refer to Regions, quotas, and limitations in
   * the Amazon GameLift Streams Developer Guide.
   */
  locations?: string[];
  /**
   * Length of time (in seconds) that Amazon GameLift Streams should wait for a client to connect or
   * reconnect to the stream session. Applies to both connection and reconnection scenarios. This
   * time span starts when the stream session reaches ACTIVE state. If no client connects before the
   * timeout, Amazon GameLift Streams terminates the stream session. Default value is 120.
   */
  connectionTimeoutSeconds?: number;
  /**
   * The maximum duration of a session. Amazon GameLift Streams will automatically terminate a
   * session after this amount of time has elapsed, regardless of any existing client connections.
   * Default value is 43200 (12 hours).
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
  performanceStatsConfiguration?: PerformanceStatsConfiguration;
  /**
   * The ARN of an AWS Identity and Access Management (IAM) role that Amazon GameLift Streams
   * assumes on your behalf during the stream session. The role grants Amazon GameLift Streams
   * permission to obtain temporary credentials for your application. The role's trust policy must
   * allow the gameliftstreams.amazonaws.com service principal to assume it. The role name must
   * start with GameLiftStreams-.
   */
  roleArn?: string;
  displayConfiguration?: DisplayConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamgroupsStreamsessionsRequestSchema: Schema<StreamgroupsStreamsessionsRequest> =
  s.object<StreamgroupsStreamsessionsRequest>(
    {
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      protocol: s.defaulted(s.literal("WebRTC"), "WebRTC"),
      signalRequest: s.string(),
      applicationIdentifier: s.string(),
      userId: s.optional(s.string()),
      locations: s.optional(s.array(s.string())),
      connectionTimeoutSeconds: s.optional(s.int()),
      sessionLengthSeconds: s.optional(s.int()),
      additionalLaunchArgs: s.optional(s.array(s.string())),
      additionalEnvironmentVariables: s.optional(s.record(s.string(), s.string())),
      performanceStatsConfiguration: s.optional(s.lazy(() => performanceStatsConfigurationSchema)),
      roleArn: s.optional(s.string()),
      displayConfiguration: s.optional(s.lazy(() => displayConfigurationSchema)),
      _keysMap: {
        clientToken: "ClientToken",
        description: "Description",
        protocol: "Protocol",
        signalRequest: "SignalRequest",
        applicationIdentifier: "ApplicationIdentifier",
        userId: "UserId",
        locations: "Locations",
        connectionTimeoutSeconds: "ConnectionTimeoutSeconds",
        sessionLengthSeconds: "SessionLengthSeconds",
        additionalLaunchArgs: "AdditionalLaunchArgs",
        additionalEnvironmentVariables: "AdditionalEnvironmentVariables",
        performanceStatsConfiguration: "PerformanceStatsConfiguration",
        roleArn: "RoleArn",
        displayConfiguration: "DisplayConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
