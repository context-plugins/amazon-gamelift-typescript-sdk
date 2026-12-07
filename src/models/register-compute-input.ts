import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterComputeInput = {
  /**
   * A unique identifier for the fleet to register the compute to. You can use either the fleet ID
   * or ARN value.
   */
  fleetId: string;
  /** A descriptive label for the compute resource. */
  computeName: string;
  /**
   * The path to a TLS certificate on your compute resource. Amazon GameLift Servers doesn't
   * validate the path and certificate.
   */
  certificatePath?: string;
  /**
   * The DNS name of the compute resource. Amazon GameLift Servers requires either a DNS name or IP
   * address.
   */
  dnsName?: string;
  /**
   * The IP address of the compute resource. Amazon GameLift Servers requires either a DNS name or
   * IP address. When registering an Anywhere fleet, an IP address is required.
   */
  ipAddress?: string;
  /**
   * The name of a custom location to associate with the compute resource being registered. This
   * parameter is required when registering a compute for an Anywhere fleet.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerComputeInputSchema: Schema<RegisterComputeInput> = s.object<RegisterComputeInput>(
  {
    fleetId: s.string(),
    computeName: s.string(),
    certificatePath: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    location: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      computeName: "ComputeName",
      certificatePath: "CertificatePath",
      dnsName: "DnsName",
      ipAddress: "IpAddress",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
