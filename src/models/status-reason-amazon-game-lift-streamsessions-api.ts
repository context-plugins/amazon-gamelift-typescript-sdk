import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A short description of the reason the stream session is in ERROR status or TERMINATED status.
 * ERROR status reasons: applicationLogS3DestinationError: Could not write the application log to
 * the Amazon S3 bucket that is configured for the streaming application. Make sure the bucket still
 * exists. internalError: An internal service error occurred. Start a new stream session to continue
 * streaming. invalidSignalRequest: The WebRTC signal request that was sent is not valid. When
 * starting or reconnecting to a stream session, use generateSignalRequest in the Amazon GameLift
 * Streams Web SDK to generate
 */
export const StatusReasonAmazonGameLiftStreamsessionsApi = {
  InternalError: "internalError",
  InvalidSignalRequest: "invalidSignalRequest",
  PlacementTimeout: "placementTimeout",
  ApplicationLogS3DestinationError: "applicationLogS3DestinationError",
  AssumeRoleFailed: "assumeRoleFailed",
  ApplicationExit: "applicationExit",
  ConnectionTimeout: "connectionTimeout",
  ReconnectionTimeout: "reconnectionTimeout",
  MaxSessionLengthTimeout: "maxSessionLengthTimeout",
  IdleTimeout: "idleTimeout",
  ApiTerminated: "apiTerminated",
} as const;
export type StatusReasonAmazonGameLiftStreamsessionsApi =
  | (typeof StatusReasonAmazonGameLiftStreamsessionsApi)[keyof typeof StatusReasonAmazonGameLiftStreamsessionsApi]
  | (string & {});

export const statusReasonAmazonGameLiftStreamsessionsApiSchema: EnumSchema<StatusReasonAmazonGameLiftStreamsessionsApi> =
  s.enumOf<StatusReasonAmazonGameLiftStreamsessionsApi>(StatusReasonAmazonGameLiftStreamsessionsApi);
