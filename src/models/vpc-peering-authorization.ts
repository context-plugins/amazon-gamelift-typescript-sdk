import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcPeeringAuthorization = {
  /**
   * A unique identifier for the Amazon Web Services account that you use to manage your Amazon
   * GameLift Servers fleet. You can find your Account ID in the Amazon Web Services Management
   * Console under account settings.
   */
  gameLiftAwsAccountId?: string;
  /** The authorization's peer VPC Amazon Web Services account ID. */
  peerVpcAwsAccountId?: string;
  /**
   * A unique identifier for a VPC with resources to be accessed by your Amazon GameLift Servers
   * fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the VPC
   * Dashboard in the Amazon Web Services Management Console. Learn more about VPC peering in VPC
   * Peering with Amazon GameLift Servers Fleets.
   */
  peerVpcId?: string;
  /**
   * Time stamp indicating when this authorization was issued. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /**
   * Time stamp indicating when this authorization expires (24 hours after issuance). Format is a
   * number expressed in Unix time as milliseconds (for example "1469498468.057").
   */
  expirationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPeeringAuthorizationSchema: Schema<VpcPeeringAuthorization> =
  s.object<VpcPeeringAuthorization>(
    {
      gameLiftAwsAccountId: s.optional(s.string()),
      peerVpcAwsAccountId: s.optional(s.string()),
      peerVpcId: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      expirationTime: s.optional(s.dateTime()),
      _keysMap: {
        gameLiftAwsAccountId: "GameLiftAwsAccountId",
        peerVpcAwsAccountId: "PeerVpcAwsAccountId",
        peerVpcId: "PeerVpcId",
        creationTime: "CreationTime",
        expirationTime: "ExpirationTime",
      },
    },
    { additionalProperties: s.json() },
  );
