import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcPeeringConnectionSchema, type VpcPeeringConnection } from "./vpc-peering-connection.js";

export type DescribeVpcPeeringConnectionsOutput = {
  /** A collection of VPC peering connection records that match the request. */
  vpcPeeringConnections?: VpcPeeringConnection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcPeeringConnectionsOutputSchema: Schema<DescribeVpcPeeringConnectionsOutput> =
  s.object<DescribeVpcPeeringConnectionsOutput>(
    {
      vpcPeeringConnections: s.optional(s.array(s.lazy(() => vpcPeeringConnectionSchema))),
      _keysMap: {
        vpcPeeringConnections: "VpcPeeringConnections",
      },
    },
    { additionalProperties: s.json() },
  );
