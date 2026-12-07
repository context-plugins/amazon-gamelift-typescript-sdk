import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data transfer protocol in use with the stream session. */
export const ProtocolStreamSessionSummary = {
  WebRtc: "WebRTC",
} as const;
export type ProtocolStreamSessionSummary =
  | (typeof ProtocolStreamSessionSummary)[keyof typeof ProtocolStreamSessionSummary]
  | (string & {});

export const protocolStreamSessionSummarySchema: EnumSchema<ProtocolStreamSessionSummary> =
  s.enumOf<ProtocolStreamSessionSummary>(ProtocolStreamSessionSummary);
