import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the fleet uses On-Demand or Spot instances. For more information, see On-Demand
 * versus Spot Instances. This fleet property can't be changed after the fleet is created.
 */
export const FleetTypeFleetAttributes = {
  OnDemand: "ON_DEMAND",
  Spot: "SPOT",
} as const;
export type FleetTypeFleetAttributes =
  | (typeof FleetTypeFleetAttributes)[keyof typeof FleetTypeFleetAttributes]
  | (string & {});

export const fleetTypeFleetAttributesSchema: EnumSchema<FleetTypeFleetAttributes> =
  s.enumOf<FleetTypeFleetAttributes>(FleetTypeFleetAttributes);
