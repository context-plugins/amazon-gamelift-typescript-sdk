import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the stream URL. Possible statuses include the following: ACTIVE: The stream
 * URL is valid and can start stream sessions. EXPIRED: The stream URL has passed its expiration
 * time and can no longer start stream sessions. REVOKED: The stream URL was revoked and can no
 * longer start stream sessions. LIMIT_REACHED: The stream URL has been used the maximum number of
 * times and can no longer start stream sessions.
 */
export const StatusAmazonGameLiftStreamurlsApi = {
  Active: "ACTIVE",
  Expired: "EXPIRED",
  Revoked: "REVOKED",
  LimitReached: "LIMIT_REACHED",
} as const;
export type StatusAmazonGameLiftStreamurlsApi =
  | (typeof StatusAmazonGameLiftStreamurlsApi)[keyof typeof StatusAmazonGameLiftStreamurlsApi]
  | (string & {});

export const statusAmazonGameLiftStreamurlsApiSchema: EnumSchema<StatusAmazonGameLiftStreamurlsApi> =
  s.enumOf<StatusAmazonGameLiftStreamurlsApi>(StatusAmazonGameLiftStreamurlsApi);
