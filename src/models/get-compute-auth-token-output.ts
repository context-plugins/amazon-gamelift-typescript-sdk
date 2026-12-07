import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetComputeAuthTokenOutput = {
  /** A unique identifier for the fleet that the compute is registered to. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /** The name of the compute resource that the authentication token is issued to. */
  computeName?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to an Amazon GameLift Servers compute resource
   * and uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  computeArn?: string;
  /** A valid temporary authentication token. */
  authToken?: string;
  /** The amount of time until the authentication token is no longer valid. */
  expirationTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComputeAuthTokenOutputSchema: Schema<GetComputeAuthTokenOutput> =
  s.object<GetComputeAuthTokenOutput>(
    {
      fleetId: s.optional(s.string()),
      fleetArn: s.optional(s.string()),
      computeName: s.optional(s.string()),
      computeArn: s.optional(s.string()),
      authToken: s.optional(s.string()),
      expirationTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        fleetId: "FleetId",
        fleetArn: "FleetArn",
        computeName: "ComputeName",
        computeArn: "ComputeArn",
        authToken: "AuthToken",
        expirationTimestamp: "ExpirationTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
