import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteVpcPeeringConnection = {
  GameLiftDeleteVpcPeeringConnection: "GameLift.DeleteVpcPeeringConnection",
} as const;
export type XAmzTargetDeleteVpcPeeringConnection =
  | (typeof XAmzTargetDeleteVpcPeeringConnection)[keyof typeof XAmzTargetDeleteVpcPeeringConnection]
  | (string & {});

export const xAmzTargetDeleteVpcPeeringConnectionSchema: EnumSchema<XAmzTargetDeleteVpcPeeringConnection> =
  s.enumOf<XAmzTargetDeleteVpcPeeringConnection>(XAmzTargetDeleteVpcPeeringConnection);
