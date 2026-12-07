import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { udpEndpointSchema, type UdpEndpoint } from "./udp-endpoint.js";

export type PingBeacon = {
  udpEndpoint?: UdpEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pingBeaconSchema: Schema<PingBeacon> = s.object<PingBeacon>(
  {
    udpEndpoint: s.optional(s.lazy(() => udpEndpointSchema)),
    _keysMap: {
      udpEndpoint: "UDPEndpoint",
    },
  },
  { additionalProperties: s.json() },
);
