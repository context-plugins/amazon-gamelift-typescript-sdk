import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonGameLiftStreamurlsApiSchema,
  type StatusAmazonGameLiftStreamurlsApi,
} from "./status-amazon-game-lift-streamurls-api.js";
import {
  statusReasonAmazonGameLiftStreamurlsApiSchema,
  type StatusReasonAmazonGameLiftStreamurlsApi,
} from "./status-reason-amazon-game-lift-streamurls-api.js";

export type StreamUrlSummary = {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies the stream URL across all Amazon Web
   * Services Regions. Format is arn:aws:gameliftstreams:[AWS Region]:[AWS
   * account]:streamurl/[stream group resource ID]/[stream URL resource ID].
   */
  arn: string;
  /** The unique identifier for the stream URL resource, for example su-1AB2C3De4. */
  streamUrlId?: string;
  /**
   * The shareable stream URL. Distribute this URL to end users so that they can start and play a
   * stream session in a hosted web player. Treat the stream URL as a secret. Anyone who has it can
   * start a stream session until the stream URL expires, is revoked, or reaches its usage limit.
   */
  streamUrl?: string;
  /**
   * The current status of the stream URL. Possible statuses include the following: ACTIVE: The
   * stream URL is valid and can start stream sessions. EXPIRED: The stream URL has passed its
   * expiration time and can no longer start stream sessions. REVOKED: The stream URL was revoked
   * and can no longer start stream sessions. LIMIT_REACHED: The stream URL has been used the
   * maximum number of times and can no longer start stream sessions.
   */
  status?: StatusAmazonGameLiftStreamurlsApi;
  /**
   * Additional information about why the stream URL is in its current status. Amazon GameLift
   * Streams populates this value when the status is REVOKED. Possible values include the following:
   * userRevoked: You revoked the stream URL. revokedAndTerminatingSessions: You revoked the stream
   * URL and Amazon GameLift Streams is ending its running stream sessions.
   * revokedAndSessionsTerminated: You revoked the stream URL and its running stream sessions have
   * ended. streamGroupDeleted: The stream group was deleted, which revoked the stream URL.
   * applicationDeleted: The application was deleted, which revoked the
   */
  statusReason?: StatusReasonAmazonGameLiftStreamurlsApi;
  /**
   * The date and time when the stream URL expires and stops accepting new stream sessions.
   * Timestamps are expressed using in ISO8601 format, such as: 2022-12-27T22:29:40+00:00 (UTC).
   */
  expiresAt?: string;
  /**
   * A timestamp that indicates when this resource was created. Timestamps are expressed using in
   * ISO8601 format, such as: 2022-12-27T22:29:40+00:00 (UTC).
   */
  createdAt?: string;
  /** The maximum number of times the stream URL can start a stream session. */
  usageLimit?: number;
  /** The number of times the stream URL can still be used to start a stream session. */
  remainingUses?: number;
  /**
   * The stream group that runs the stream sessions. This value is an Amazon Resource Name (ARN)
   * that uniquely identifies the stream group resource. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:streamgroup/sg-1AB2C3De4.
   */
  streamGroupArn?: string;
  /**
   * The application that runs in the stream sessions. This value is an Amazon Resource Name (ARN)
   * that uniquely identifies the application resource. Example ARN:
   * arn:aws:gameliftstreams:us-west-2:111122223333:application/a-9ZY8X7Wv6.
   */
  applicationArn?: string;
  /**
   * The maximum length of time, in seconds, that a stream session started from this stream URL can
   * run.
   */
  sessionLengthSeconds?: number;
  /** The descriptive label for the stream URL. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamUrlSummarySchema: Schema<StreamUrlSummary> = s.object<StreamUrlSummary>(
  {
    arn: s.string(),
    streamUrlId: s.optional(s.string()),
    streamUrl: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonGameLiftStreamurlsApiSchema)),
    statusReason: s.optional(s.lazy(() => statusReasonAmazonGameLiftStreamurlsApiSchema)),
    expiresAt: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    usageLimit: s.optional(s.int()),
    remainingUses: s.optional(s.int()),
    streamGroupArn: s.optional(s.string()),
    applicationArn: s.optional(s.string()),
    sessionLengthSeconds: s.optional(s.int()),
    description: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      streamUrlId: "StreamUrlId",
      streamUrl: "StreamUrl",
      status: "Status",
      statusReason: "StatusReason",
      expiresAt: "ExpiresAt",
      createdAt: "CreatedAt",
      usageLimit: "UsageLimit",
      remainingUses: "RemainingUses",
      streamGroupArn: "StreamGroupArn",
      applicationArn: "ApplicationArn",
      sessionLengthSeconds: "SessionLengthSeconds",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
