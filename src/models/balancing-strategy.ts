import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how Amazon GameLift Servers FleetIQ balances the use of Spot Instances and On-Demand
 * Instances in the game server group. Method options include the following: SPOT_ONLY - Only Spot
 * Instances are used in the game server group. If Spot Instances are unavailable or not viable for
 * game hosting, the game server group provides no hosting capacity until Spot Instances can again
 * be used. Until then, no new instances are started, and the existing nonviable Spot Instances are
 * terminated (after current gameplay ends) and are not replaced. SPOT_PREFERRED - (default value)
 * Spot Instances are used
 */
export const BalancingStrategy = {
  SpotOnly: "SPOT_ONLY",
  SpotPreferred: "SPOT_PREFERRED",
  OnDemandOnly: "ON_DEMAND_ONLY",
} as const;
export type BalancingStrategy = (typeof BalancingStrategy)[keyof typeof BalancingStrategy] | (string & {});

export const balancingStrategySchema: EnumSchema<BalancingStrategy> =
  s.enumOf<BalancingStrategy>(BalancingStrategy);
