import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateVpcPeeringAuthorization = {
  GameLiftCreateVpcPeeringAuthorization: "GameLift.CreateVpcPeeringAuthorization",
} as const;
export type XAmzTargetCreateVpcPeeringAuthorization =
  | (typeof XAmzTargetCreateVpcPeeringAuthorization)[keyof typeof XAmzTargetCreateVpcPeeringAuthorization]
  | (string & {});

export const xAmzTargetCreateVpcPeeringAuthorizationSchema: EnumSchema<XAmzTargetCreateVpcPeeringAuthorization> =
  s.enumOf<XAmzTargetCreateVpcPeeringAuthorization>(XAmzTargetCreateVpcPeeringAuthorization);
