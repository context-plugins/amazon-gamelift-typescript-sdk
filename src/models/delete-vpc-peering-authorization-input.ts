import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVpcPeeringAuthorizationInput = {
  /**
   * A unique identifier for the Amazon Web Services account that you use to manage your Amazon
   * GameLift Servers fleet. You can find your Account ID in the Amazon Web Services Management
   * Console under account settings.
   */
  gameLiftAwsAccountId: string;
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

export const deleteVpcPeeringAuthorizationInputSchema: Schema<DeleteVpcPeeringAuthorizationInput> =
  s.object<DeleteVpcPeeringAuthorizationInput>(
    {
      gameLiftAwsAccountId: s.string(),
      peerVpcId: s.string(),
      _keysMap: {
        gameLiftAwsAccountId: "GameLiftAwsAccountId",
        peerVpcId: "PeerVpcId",
      },
    },
    { additionalProperties: s.json() },
  );
