import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is
 * set to ON_DEMAND. Learn more about when to use On-Demand versus Spot Instances. This fleet
 * property can't be changed after the fleet is created.
 */
export const FleetType = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type FleetType = (typeof FleetType)[keyof typeof FleetType] | (string & {});

export const fleetTypeSchema: EnumSchema<FleetType> = s.enumOf<FleetType>(FleetType);
