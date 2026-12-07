import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates health status of the game server. A request that includes this parameter updates the
 * game server's LastHealthCheckTime timestamp.
 */
export const HealthCheck = {
  Healthy: "HEALTHY",
} as const;
export type HealthCheck = (typeof HealthCheck)[keyof typeof HealthCheck] | (string & {});

export const healthCheckSchema: EnumSchema<HealthCheck> = s.enumOf<HealthCheck>(HealthCheck);
