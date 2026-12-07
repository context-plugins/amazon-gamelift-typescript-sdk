import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protocolSchema, type Protocol } from "./protocol.js";

export type IpPermission = {
  /**
   * A starting value for a range of allowed port numbers. For fleets using Linux builds, only ports
   * 22 and 1026-60000 are valid. For fleets using Windows builds, only ports 1026-60000 are valid.
   */
  fromPort: number;
  /**
   * An ending value for a range of allowed port numbers. Port numbers are end-inclusive. This value
   * must be equal to or greater than FromPort. For fleets using Linux builds, only ports 22 and
   * 1026-60000 are valid. For fleets using Windows builds, only ports 1026-60000 are valid.
   */
  toPort: number;
  /**
   * A range of allowed IP addresses. This value must be expressed in CIDR notation. Example:
   * "000.000.000.000/[subnet mask]" or optionally the shortened version "0.0.0.0/[subnet mask]".
   */
  ipRange: string;
  /** The network communication protocol used by the fleet. */
  protocol: Protocol;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipPermissionSchema: Schema<IpPermission> = s.object<IpPermission>(
  {
    fromPort: s.int(),
    toPort: s.int(),
    ipRange: s.string(),
    protocol: protocolSchema,
    _keysMap: {
      fromPort: "FromPort",
      toPort: "ToPort",
      ipRange: "IpRange",
      protocol: "Protocol",
    },
  },
  { additionalProperties: s.json() },
);
