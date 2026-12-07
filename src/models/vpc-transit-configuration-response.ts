import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcTransitConfigurationResponse = {
  /** The ID of the Amazon VPC that is connected to the stream group. */
  vpcId?: string;
  /** The IPv4 CIDR blocks in your VPC that the stream group can access. */
  ipv4CidrBlocks?: string[];
  /**
   * The ID of the Transit Gateway that Amazon GameLift Streams created for this VPC connection. Use
   * this ID when creating your VPC attachment.
   */
  transitGatewayId?: string;
  /**
   * The ARN of the AWS Resource Access Manager resource share for the Transit Gateway. You must
   * accept this resource share before you can create a VPC attachment.
   */
  transitGatewayResourceShareArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcTransitConfigurationResponseSchema: Schema<VpcTransitConfigurationResponse> =
  s.object<VpcTransitConfigurationResponse>(
    {
      vpcId: s.optional(s.string()),
      ipv4CidrBlocks: s.optional(s.array(s.string())),
      transitGatewayId: s.optional(s.string()),
      transitGatewayResourceShareArn: s.optional(s.string()),
      _keysMap: {
        vpcId: "VpcId",
        ipv4CidrBlocks: "Ipv4CidrBlocks",
        transitGatewayId: "TransitGatewayId",
        transitGatewayResourceShareArn: "TransitGatewayResourceShareArn",
      },
    },
    { additionalProperties: s.json() },
  );
