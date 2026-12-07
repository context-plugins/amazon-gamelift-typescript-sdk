import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteVpcPeeringAuthorization = {
  GameLiftDeleteVpcPeeringAuthorization: "GameLift.DeleteVpcPeeringAuthorization",
} as const;
export type XAmzTargetDeleteVpcPeeringAuthorization =
  | (typeof XAmzTargetDeleteVpcPeeringAuthorization)[keyof typeof XAmzTargetDeleteVpcPeeringAuthorization]
  | (string & {});

export const xAmzTargetDeleteVpcPeeringAuthorizationSchema: EnumSchema<XAmzTargetDeleteVpcPeeringAuthorization> =
  s.enumOf<XAmzTargetDeleteVpcPeeringAuthorization>(XAmzTargetDeleteVpcPeeringAuthorization);
