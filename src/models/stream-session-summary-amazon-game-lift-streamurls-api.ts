import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportFilesMetadataAmazonGameLiftStreamurlsApiSchema,
  type ExportFilesMetadataAmazonGameLiftStreamurlsApi,
} from "./export-files-metadata-amazon-game-lift-streamurls-api.js";
import {
  protocolStreamSessionSummarySchema,
  type ProtocolStreamSessionSummary,
} from "./protocol-stream-session-summary.js";
import {
  statusReasonStreamSessionSummarySchema,
  type StatusReasonStreamSessionSummary,
} from "./status-reason-stream-session-summary.js";
import {
  statusStreamSessionSummarySchema,
  type StatusStreamSessionSummary,
} from "./status-stream-session-summary.js";

export type StreamSessionSummaryAmazonGameLiftStreamurlsApi = {
  /**
   * An Amazon Resource Name (ARN) that uniquely identifies the stream session resource. Example
   * ARN: arn:aws:gameliftstreams:us-west-2:111122223333:streamsession/sg-1AB2C3De4/ABC123def4567.
   */
  arn?: string;
  /** An opaque, unique identifier for an end-user, defined by the developer. */
  userId?: string;
  /**
   * The current status of the stream session resource. ACTIVATING: The stream session is starting
   * and preparing to stream. ACTIVE: The stream session is ready and waiting for a client
   * connection. A client has ConnectionTimeoutSeconds (specified in StartStreamSession) from when
   * the session reaches ACTIVE state to establish a connection. If no client connects within this
   * timeframe, the session automatically terminates. CONNECTED: The stream session has a connected
   * client. A session will automatically terminate if there is no user input for 60 minutes, or if
   * the maximum length of a session specified
   */
  status?: StatusStreamSessionSummary;
  /**
   * A short description of the reason the stream session is in ERROR status or TERMINATED status.
   * ERROR status reasons: applicationLogS3DestinationError: Could not write the application log to
   * the Amazon S3 bucket that is configured for the streaming application. Make sure the bucket
   * still exists. internalError: An internal service error occurred. Start a new stream session to
   * continue streaming. invalidSignalRequest: The WebRTC signal request that was sent is not valid.
   * When starting or reconnecting to a stream session, use generateSignalRequest in the Amazon
   * GameLift Streams Web SDK to generate
   */
  statusReason?: StatusReasonStreamSessionSummary;
  /** The data transfer protocol in use with the stream session. */
  protocol?: ProtocolStreamSessionSummary;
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
   * An Amazon Resource Name (ARN) that uniquely identifies the application resource. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6.
   */
  applicationArn?: string;
  exportFilesMetadata?: ExportFilesMetadataAmazonGameLiftStreamurlsApi;
  /**
   * The location where Amazon GameLift Streams hosts and streams your application. For example,
   * us-east-1. For a complete list of locations that Amazon GameLift Streams supports, refer to
   * Regions, quotas, and limitations in the Amazon GameLift Streams Developer Guide.
   */
  location?: string;
  /**
   * The ARN of the AWS Identity and Access Management (IAM) role that Amazon GameLift Streams
   * assumes on behalf of your application during the stream session.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSessionSummaryAmazonGameLiftStreamurlsApiSchema: Schema<StreamSessionSummaryAmazonGameLiftStreamurlsApi> =
  s.object<StreamSessionSummaryAmazonGameLiftStreamurlsApi>(
    {
      arn: s.optional(s.string()),
      userId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusStreamSessionSummarySchema)),
      statusReason: s.optional(s.lazy(() => statusReasonStreamSessionSummarySchema)),
      protocol: s.optional(s.lazy(() => protocolStreamSessionSummarySchema)),
      lastUpdatedAt: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      applicationArn: s.optional(s.string()),
      exportFilesMetadata: s.optional(s.lazy(() => exportFilesMetadataAmazonGameLiftStreamurlsApiSchema)),
      location: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        userId: "UserId",
        status: "Status",
        statusReason: "StatusReason",
        protocol: "Protocol",
        lastUpdatedAt: "LastUpdatedAt",
        createdAt: "CreatedAt",
        applicationArn: "ApplicationArn",
        exportFilesMetadata: "ExportFilesMetadata",
        location: "Location",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
