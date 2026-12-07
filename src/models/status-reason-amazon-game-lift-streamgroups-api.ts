import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A short description of the reason that the stream group is in ERROR status. The possible reasons
 * can be one of the following: internalError: The request can't process right now because of an
 * issue with the server. Try again later. noAvailableInstances: Amazon GameLift Streams does not
 * currently have enough available capacity to fulfill your request. Wait a few minutes and retry
 * the request as capacity can shift frequently. You can also try to make the request using a
 * different stream class or in another region.
 */
export const StatusReasonAmazonGameLiftStreamgroupsApi = {
  InternalError: "internalError",
  NoAvailableInstances: "noAvailableInstances",
} as const;
export type StatusReasonAmazonGameLiftStreamgroupsApi =
  | (typeof StatusReasonAmazonGameLiftStreamgroupsApi)[keyof typeof StatusReasonAmazonGameLiftStreamgroupsApi]
  | (string & {});

export const statusReasonAmazonGameLiftStreamgroupsApiSchema: EnumSchema<StatusReasonAmazonGameLiftStreamgroupsApi> =
  s.enumOf<StatusReasonAmazonGameLiftStreamgroupsApi>(StatusReasonAmazonGameLiftStreamgroupsApi);
