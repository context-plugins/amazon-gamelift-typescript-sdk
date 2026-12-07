import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of compute resource used to host your game servers. You can use your own compute
 * resources with Amazon GameLift Servers Anywhere or use Amazon EC2 instances with managed Amazon
 * GameLift Servers.
 */
export const ComputeTypeFleetAttributes = {
  Ec2: "EC2",
  Anywhere: "ANYWHERE",
} as const;
export type ComputeTypeFleetAttributes =
  | (typeof ComputeTypeFleetAttributes)[keyof typeof ComputeTypeFleetAttributes]
  | (string & {});

export const computeTypeFleetAttributesSchema: EnumSchema<ComputeTypeFleetAttributes> =
  s.enumOf<ComputeTypeFleetAttributes>(ComputeTypeFleetAttributes);
