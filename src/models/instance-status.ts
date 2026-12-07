import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InstanceStatus = {
  Active: "ACTIVE",
  Draining: "DRAINING",
} as const;
export type InstanceStatus = (typeof InstanceStatus)[keyof typeof InstanceStatus] | (string & {});

export const instanceStatusSchema: EnumSchema<InstanceStatus> = s.enumOf<InstanceStatus>(InstanceStatus);
