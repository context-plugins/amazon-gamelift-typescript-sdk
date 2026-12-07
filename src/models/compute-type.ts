import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of compute resource used to host your game servers. EC2 – The game server build is
 * deployed to Amazon EC2 instances for cloud hosting. This is the default setting. ANYWHERE – Game
 * servers and supporting software are deployed to compute resources that you provide and manage.
 * With this compute type, you can also set the AnywhereConfiguration parameter.
 */
export const ComputeType = {
  Ec2: "EC2",
  Anywhere: "ANYWHERE",
} as const;
export type ComputeType = (typeof ComputeType)[keyof typeof ComputeType] | (string & {});

export const computeTypeSchema: EnumSchema<ComputeType> = s.enumOf<ComputeType>(ComputeType);
