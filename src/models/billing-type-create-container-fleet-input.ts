import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to use On-Demand or Spot instances for this fleet. Learn more about when to use
 * On-Demand versus Spot Instances. This fleet property can't be changed after the fleet is created.
 * By default, this property is set to ON_DEMAND. You can't update this fleet property later.
 */
export const BillingTypeCreateContainerFleetInput = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type BillingTypeCreateContainerFleetInput =
  | (typeof BillingTypeCreateContainerFleetInput)[keyof typeof BillingTypeCreateContainerFleetInput]
  | (string & {});

export const billingTypeCreateContainerFleetInputSchema: EnumSchema<BillingTypeCreateContainerFleetInput> =
  s.enumOf<BillingTypeCreateContainerFleetInput>(BillingTypeCreateContainerFleetInput);
