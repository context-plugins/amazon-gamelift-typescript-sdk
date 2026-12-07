import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { displayConfigurationSchema, type DisplayConfiguration } from "./display-configuration.js";
import { exportFilesMetadataSchema, type ExportFilesMetadata } from "./export-files-metadata.js";
import {
  performanceStatsConfigurationSchema,
  type PerformanceStatsConfiguration,
} from "./performance-stats-configuration.js";
import {
  protocolAmazonGameLiftStreamsessionsApiSchema,
  type ProtocolAmazonGameLiftStreamsessionsApi,
} from "./protocol-amazon-game-lift-streamsessions-api.js";
import { statusActivatingSchema, type StatusActivating } from "./status-activating.js";
import {
  statusReasonAmazonGameLiftStreamsessionsApiSchema,
  type StatusReasonAmazonGameLiftStreamsessionsApi,
} from "./status-reason-amazon-game-lift-streamsessions-api.js";

export type StartStreamSessionOutput = {
  /**
   * The Amazon Resource Name (ARN) that's assigned to a stream session resource. When combined with
   * the stream group resource ID, this value uniquely identifies the stream session across all
   * Amazon Web Services Regions. Format is arn:aws:gameliftstreams:[AWS Region]:[AWS
   * account]:streamsession/[stream group resource ID]/[stream session resource ID].
   */
  arn?: string;
  /** A human-readable label for the stream session. You can update this value at any time. */
  description?: string;
  /**
   * The unique identifier for the Amazon GameLift Streams stream group that is hosting the stream
   * session. Format example: sg-1AB2C3De4.
   */
  streamGroupId?: string;
  /** An opaque, unique identifier for an end-user, defined by the developer. */
  userId?: string;
  /**
   * The current status of the stream session. A stream session is ready for a client to connect
   * when in ACTIVE status. ACTIVATING: The stream session is starting and preparing to stream.
   * ACTIVE: The stream session is ready and waiting for a client connection. A client has
   * ConnectionTimeoutSeconds (specified in StartStreamSession) from when the session reaches ACTIVE
   * state to establish a connection. If no client connects within this timeframe, the session
   * automatically terminates. CONNECTED: The stream session has a connected client. A session will
   * automatically terminate if there is no user input
   */
  status?: StatusActivating;
  /**
   * A short description of the reason the stream session is in ERROR status or TERMINATED status.
   * ERROR status reasons: applicationLogS3DestinationError: Could not write the application log to
   * the Amazon S3 bucket that is configured for the streaming application. Make sure the bucket
   * still exists. internalError: An internal service error occurred. Start a new stream session to
   * continue streaming. invalidSignalRequest: The WebRTC signal request that was sent is not valid.
   * When starting or reconnecting to a stream session, use generateSignalRequest in the Amazon
   * GameLift Streams Web SDK to generate
   */
  statusReason?: StatusReasonAmazonGameLiftStreamsessionsApi;
  /** The data transfer protocol in use with the stream session. */
  protocol?: ProtocolAmazonGameLiftStreamsessionsApi;
  /**
   * The location where Amazon GameLift Streams hosts and streams your application. For example,
   * us-east-1. For a complete list of locations that Amazon GameLift Streams supports, refer to
   * Regions, quotas, and limitations in the Amazon GameLift Streams Developer Guide.
   */
  location?: string;
  /**
   * The WebRTC ICE offer string that a client generates to initiate a connection to the stream
   * session.
   */
  signalRequest?: string;
  /** The WebRTC answer string that the stream server generates in response to the SignalRequest. */
  signalResponse?: string;
  /**
   * The length of time that Amazon GameLift Streams should wait for a client to connect or
   * reconnect to the stream session. This time span starts when the stream session reaches ACTIVE
   * or PENDING_CLIENT_RECONNECTION state. If no client connects (or reconnects) before the timeout,
   * Amazon GameLift Streams terminates the stream session.
   */
  connectionTimeoutSeconds?: number;
  /**
   * The maximum duration of a session. Amazon GameLift Streams will automatically terminate a
   * session after this amount of time has elapsed, regardless of any existing client connections.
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
   * Access location for log files that your content generates during a stream session. These log
   * files are uploaded to cloud storage location at the end of a stream session. The Amazon
   * GameLift Streams application resource defines which log files to upload.
   */
  logFileLocationUri?: string;
  /**
   * The URL of an S3 bucket that stores Amazon GameLift Streams WebSDK files. The URL is used to
   * establish connection with the client.
   */
  webSdkProtocolUrl?: string;
  /**
   * A timestamp that indicates when this resource was last updated. Timestamps are expressed using
   * in ISO8601 format, such as: 2022-12-27T22:29:40+00:00 (UTC).
   */
  lastUpdatedAt?: string;
  /**
   * A timestamp that indicates when this resource was created. Timestamps are expressed using in
   * ISO8601 format, such as: 2022-12-27T22:29:40+00:00 (UTC).
   */
  createdAt?: string;
  /**
   * The application streaming in this session. This value is an Amazon Resource Name (ARN) that
   * uniquely identifies the application resource. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6.
   */
  applicationArn?: string;
  exportFilesMetadata?: ExportFilesMetadata;
  /**
   * The ARN of the AWS Identity and Access Management (IAM) role that Amazon GameLift Streams
   * assumes on behalf of your application during the stream session.
   */
  roleArn?: string;
  displayConfiguration?: DisplayConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startStreamSessionOutputSchema: Schema<StartStreamSessionOutput> =
  s.object<StartStreamSessionOutput>(
    {
      arn: s.optional(s.string()),
      description: s.optional(s.string()),
      streamGroupId: s.optional(s.string()),
      userId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusActivatingSchema)),
      statusReason: s.optional(s.lazy(() => statusReasonAmazonGameLiftStreamsessionsApiSchema)),
      protocol: s.optional(s.lazy(() => protocolAmazonGameLiftStreamsessionsApiSchema)),
      location: s.optional(s.string()),
      signalRequest: s.optional(s.string()),
      signalResponse: s.optional(s.string()),
      connectionTimeoutSeconds: s.optional(s.int()),
      sessionLengthSeconds: s.optional(s.int()),
      additionalLaunchArgs: s.optional(s.array(s.string())),
      additionalEnvironmentVariables: s.optional(s.record(s.string(), s.string())),
      performanceStatsConfiguration: s.optional(s.lazy(() => performanceStatsConfigurationSchema)),
      logFileLocationUri: s.optional(s.string()),
      webSdkProtocolUrl: s.optional(s.string()),
      lastUpdatedAt: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      applicationArn: s.optional(s.string()),
      exportFilesMetadata: s.optional(s.lazy(() => exportFilesMetadataSchema)),
      roleArn: s.optional(s.string()),
      displayConfiguration: s.optional(s.lazy(() => displayConfigurationSchema)),
      _keysMap: {
        arn: "Arn",
        description: "Description",
        streamGroupId: "StreamGroupId",
        userId: "UserId",
        status: "Status",
        statusReason: "StatusReason",
        protocol: "Protocol",
        location: "Location",
        signalRequest: "SignalRequest",
        signalResponse: "SignalResponse",
        connectionTimeoutSeconds: "ConnectionTimeoutSeconds",
        sessionLengthSeconds: "SessionLengthSeconds",
        additionalLaunchArgs: "AdditionalLaunchArgs",
        additionalEnvironmentVariables: "AdditionalEnvironmentVariables",
        performanceStatsConfiguration: "PerformanceStatsConfiguration",
        logFileLocationUri: "LogFileLocationUri",
        webSdkProtocolUrl: "WebSdkProtocolUrl",
        lastUpdatedAt: "LastUpdatedAt",
        createdAt: "CreatedAt",
        applicationArn: "ApplicationArn",
        exportFilesMetadata: "ExportFilesMetadata",
        roleArn: "RoleArn",
        displayConfiguration: "DisplayConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
