import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateVpcPeeringConnectionInput = {
  /**
   * A unique identifier for the fleet. You can use either the fleet ID or ARN value. This tells
   * Amazon GameLift Servers which GameLift VPC to peer with.
   */
  fleetId: string;
  /**
   * A unique identifier for the Amazon Web Services account with the VPC that you want to peer your
   * Amazon GameLift Servers fleet with. You can find your Account ID in the Amazon Web Services
   * Management Console under account settings.
   */
  peerVpcAwsAccountId: string;
  /**
   * A unique identifier for a VPC with resources to be accessed by your Amazon GameLift Servers
   * fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the VPC
   * Dashboard in the Amazon Web Services Management Console. Learn more about VPC peering in VPC
   * Peering with Amazon GameLift Servers Fleets.
   */
  peerVpcId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVpcPeeringConnectionInputSchema: Schema<CreateVpcPeeringConnectionInput> =
  s.object<CreateVpcPeeringConnectionInput>(
    {
      fleetId: s.string(),
      peerVpcAwsAccountId: s.string(),
      peerVpcId: s.string(),
      _keysMap: {
        fleetId: "FleetId",
        peerVpcAwsAccountId: "PeerVpcAwsAccountId",
        peerVpcId: "PeerVpcId",
      },
    },
    { additionalProperties: s.json() },
  );
