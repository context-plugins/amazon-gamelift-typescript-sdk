import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UdpEndpoint = {
  /** The domain name of the UDP endpoint. */
  domain?: string;
  /**
   * The port number of the UDP endpoint. For Amazon GameLift Servers ping beacons, this is
   * typically port 7770.
   */
  port?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const udpEndpointSchema: Schema<UdpEndpoint> = s.object<UdpEndpoint>(
  {
    domain: s.optional(s.string()),
    port: s.optional(s.int()),
    _keysMap: {
      domain: "Domain",
      port: "Port",
    },
  },
  { additionalProperties: s.json() },
);
