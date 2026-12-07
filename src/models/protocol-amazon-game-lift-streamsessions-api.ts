import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data transfer protocol in use with the stream session. */
export const ProtocolAmazonGameLiftStreamsessionsApi = {
  WebRtc: "WebRTC",
} as const;
export type ProtocolAmazonGameLiftStreamsessionsApi =
  | (typeof ProtocolAmazonGameLiftStreamsessionsApi)[keyof typeof ProtocolAmazonGameLiftStreamsessionsApi]
  | (string & {});

export const protocolAmazonGameLiftStreamsessionsApiSchema: EnumSchema<ProtocolAmazonGameLiftStreamsessionsApi> =
  s.enumOf<ProtocolAmazonGameLiftStreamsessionsApi>(ProtocolAmazonGameLiftStreamsessionsApi);
