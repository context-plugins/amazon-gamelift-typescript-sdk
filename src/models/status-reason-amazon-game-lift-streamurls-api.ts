import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Additional information about why the stream URL is in its current status. Amazon GameLift Streams
 * populates this value when the status is REVOKED. Possible values include the following:
 * userRevoked: You revoked the stream URL. revokedAndTerminatingSessions: You revoked the stream
 * URL and Amazon GameLift Streams is ending its running stream sessions.
 * revokedAndSessionsTerminated: You revoked the stream URL and its running stream sessions have
 * ended. streamGroupDeleted: The stream group was deleted, which revoked the stream URL.
 * applicationDeleted: The application was deleted, which revoked the
 */
export const StatusReasonAmazonGameLiftStreamurlsApi = {
  UserRevoked: "userRevoked",
  RevokedAndTerminatingSessions: "revokedAndTerminatingSessions",
  RevokedAndSessionsTerminated: "revokedAndSessionsTerminated",
  StreamGroupDeleted: "streamGroupDeleted",
  ApplicationDeleted: "applicationDeleted",
} as const;
export type StatusReasonAmazonGameLiftStreamurlsApi =
  | (typeof StatusReasonAmazonGameLiftStreamurlsApi)[keyof typeof StatusReasonAmazonGameLiftStreamurlsApi]
  | (string & {});

export const statusReasonAmazonGameLiftStreamurlsApiSchema: EnumSchema<StatusReasonAmazonGameLiftStreamurlsApi> =
  s.enumOf<StatusReasonAmazonGameLiftStreamurlsApi>(StatusReasonAmazonGameLiftStreamurlsApi);
