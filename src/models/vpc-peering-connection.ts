import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  vpcPeeringConnectionStatusSchema,
  type VpcPeeringConnectionStatus,
} from "./vpc-peering-connection-status.js";

export type VpcPeeringConnection = {
  /**
   * A unique identifier for the fleet. This ID determines the ID of the Amazon GameLift Servers VPC
   * for your fleet.
   */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) associated with the GameLift fleet resource for this connection.
   */
  fleetArn?: string;
  /**
   * CIDR block of IPv4 addresses assigned to the VPC peering connection for the GameLift VPC. The
   * peered VPC also has an IPv4 CIDR block associated with it; these blocks cannot overlap or the
   * peering connection cannot be created.
   */
  ipV4CidrBlock?: string;
  /**
   * A unique identifier that is automatically assigned to the connection record. This ID is
   * referenced in VPC peering connection events, and is used when deleting a connection.
   */
  vpcPeeringConnectionId?: string;
  status?: VpcPeeringConnectionStatus;
  /**
   * A unique identifier for a VPC with resources to be accessed by your Amazon GameLift Servers
   * fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the VPC
   * Dashboard in the Amazon Web Services Management Console. Learn more about VPC peering in VPC
   * Peering with Amazon GameLift Servers Fleets.
   */
  peerVpcId?: string;
  /**
   * A unique identifier for the VPC that contains the Amazon GameLift Servers fleet for this
   * connection. This VPC is managed by Amazon GameLift Servers and does not appear in your Amazon
   * Web Services account.
   */
  gameLiftVpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPeeringConnectionSchema: Schema<VpcPeeringConnection> = s.object<VpcPeeringConnection>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    ipV4CidrBlock: s.optional(s.string()),
    vpcPeeringConnectionId: s.optional(s.string()),
    status: s.optional(s.lazy(() => vpcPeeringConnectionStatusSchema)),
    peerVpcId: s.optional(s.string()),
    gameLiftVpcId: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      ipV4CidrBlock: "IpV4CidrBlock",
      vpcPeeringConnectionId: "VpcPeeringConnectionId",
      status: "Status",
      peerVpcId: "PeerVpcId",
      gameLiftVpcId: "GameLiftVpcId",
    },
  },
  { additionalProperties: s.json() },
);
