import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The condition that the dependency container must reach before the dependent container can start.
 * Valid conditions include: START - The dependency container must have started. COMPLETE - The
 * dependency container has run to completion (exits). Use this condition with nonessential
 * containers, such as those that run a script and then exit. The dependency container can't be an
 * essential container. SUCCESS - The dependency container has run to completion and exited with a
 * zero status. The dependency container can't be an essential container. HEALTHY - The dependency
 * container has passed its Docker h
 */
export const Condition = {
  Start: "START",
  Complete: "COMPLETE",
  Success: "SUCCESS",
  Healthy: "HEALTHY",
} as const;
export type Condition = (typeof Condition)[keyof typeof Condition] | (string & {});

export const conditionSchema: EnumSchema<Condition> = s.enumOf<Condition>(Condition);
