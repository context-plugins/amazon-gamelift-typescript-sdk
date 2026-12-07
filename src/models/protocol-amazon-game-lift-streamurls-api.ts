import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data transport protocol used for stream sessions started from this stream URL. */
export const ProtocolAmazonGameLiftStreamurlsApi = {
  WebRtc: "WebRTC",
} as const;
export type ProtocolAmazonGameLiftStreamurlsApi =
  | (typeof ProtocolAmazonGameLiftStreamurlsApi)[keyof typeof ProtocolAmazonGameLiftStreamurlsApi]
  | (string & {});

export const protocolAmazonGameLiftStreamurlsApiSchema: EnumSchema<ProtocolAmazonGameLiftStreamurlsApi> =
  s.enumOf<ProtocolAmazonGameLiftStreamurlsApi>(ProtocolAmazonGameLiftStreamurlsApi);
