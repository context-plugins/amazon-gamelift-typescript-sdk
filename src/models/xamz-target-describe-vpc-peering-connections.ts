import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeVpcPeeringConnections = {
  GameLiftDescribeVpcPeeringConnections: "GameLift.DescribeVpcPeeringConnections",
} as const;
export type XAmzTargetDescribeVpcPeeringConnections =
  | (typeof XAmzTargetDescribeVpcPeeringConnections)[keyof typeof XAmzTargetDescribeVpcPeeringConnections]
  | (string & {});

export const xAmzTargetDescribeVpcPeeringConnectionsSchema: EnumSchema<XAmzTargetDescribeVpcPeeringConnections> =
  s.enumOf<XAmzTargetDescribeVpcPeeringConnections>(XAmzTargetDescribeVpcPeeringConnections);
