import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateVpcPeeringConnection = {
  GameLiftCreateVpcPeeringConnection: "GameLift.CreateVpcPeeringConnection",
} as const;
export type XAmzTargetCreateVpcPeeringConnection =
  | (typeof XAmzTargetCreateVpcPeeringConnection)[keyof typeof XAmzTargetCreateVpcPeeringConnection]
  | (string & {});

export const xAmzTargetCreateVpcPeeringConnectionSchema: EnumSchema<XAmzTargetCreateVpcPeeringConnection> =
  s.enumOf<XAmzTargetCreateVpcPeeringConnection>(XAmzTargetCreateVpcPeeringConnection);
