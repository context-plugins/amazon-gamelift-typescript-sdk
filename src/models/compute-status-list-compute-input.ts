import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of computes in a managed container fleet, based on the success of the latest update
 * deployment. ACTIVE -- The compute is deployed with the correct container definitions. It is ready
 * to process game servers and host game sessions. IMPAIRED -- An update deployment to the compute
 * failed, and the compute is deployed with incorrect container definitions.
 */
export const ComputeStatusListComputeInput = {
  Active: "ACTIVE",
  Impaired: "IMPAIRED",
} as const;
export type ComputeStatusListComputeInput =
  | (typeof ComputeStatusListComputeInput)[keyof typeof ComputeStatusListComputeInput]
  | (string & {});

export const computeStatusListComputeInputSchema: EnumSchema<ComputeStatusListComputeInput> =
  s.enumOf<ComputeStatusListComputeInput>(ComputeStatusListComputeInput);
