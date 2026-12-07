import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeVpcPeeringAuthorizations = {
  GameLiftDescribeVpcPeeringAuthorizations: "GameLift.DescribeVpcPeeringAuthorizations",
} as const;
export type XAmzTargetDescribeVpcPeeringAuthorizations =
  | (typeof XAmzTargetDescribeVpcPeeringAuthorizations)[keyof typeof XAmzTargetDescribeVpcPeeringAuthorizations]
  | (string & {});

export const xAmzTargetDescribeVpcPeeringAuthorizationsSchema: EnumSchema<XAmzTargetDescribeVpcPeeringAuthorizations> =
  s.enumOf<XAmzTargetDescribeVpcPeeringAuthorizations>(XAmzTargetDescribeVpcPeeringAuthorizations);
