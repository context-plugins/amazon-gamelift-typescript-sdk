import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVpcPeeringConnectionInput = {
  /**
   * A unique identifier for the fleet. This fleet specified must match the fleet referenced in the
   * VPC peering connection record. You can use either the fleet ID or ARN value.
   */
  fleetId: string;
  /** A unique identifier for a VPC peering connection. */
  vpcPeeringConnectionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVpcPeeringConnectionInputSchema: Schema<DeleteVpcPeeringConnectionInput> =
  s.object<DeleteVpcPeeringConnectionInput>(
    {
      fleetId: s.string(),
      vpcPeeringConnectionId: s.string(),
      _keysMap: {
        fleetId: "FleetId",
        vpcPeeringConnectionId: "VpcPeeringConnectionId",
      },
    },
    { additionalProperties: s.json() },
  );
