import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the fleet uses On-Demand or Spot instances for this fleet. Learn more about
 * when to use On-Demand versus Spot Instances. You can't update this fleet property. By default,
 * this property is set to ON_DEMAND.
 */
export const BillingType = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type BillingType = (typeof BillingType)[keyof typeof BillingType] | (string & {});

export const billingTypeSchema: EnumSchema<BillingType> = s.enumOf<BillingType>(BillingType);
