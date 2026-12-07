import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines what actions to take if a deployment fails validation. If the fleet is multi-location,
 * this strategy applies across all fleet locations. ROLLBACK -- Returns all of the fleet's
 * containers to the last successful deployment. MAINTAIN -- Keeps the containers that failed
 * validation in place so that you can inspect them, and returns all other containers to the last
 * successful deployment. Use this option when you're deploying a container image that you want to
 * be able to debug on failure. Default value: MAINTAIN
 */
export const ImpairmentStrategy = {
  Maintain: "MAINTAIN",
  Rollback: "ROLLBACK",
} as const;
export type ImpairmentStrategy = (typeof ImpairmentStrategy)[keyof typeof ImpairmentStrategy] | (string & {});

export const impairmentStrategySchema: EnumSchema<ImpairmentStrategy> =
  s.enumOf<ImpairmentStrategy>(ImpairmentStrategy);
