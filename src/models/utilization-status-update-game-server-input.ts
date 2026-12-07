import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates if the game server is available or is currently hosting gameplay. You can update a game
 * server status from AVAILABLE to UTILIZED, but you can't change the status from UTILIZED to
 * AVAILABLE.
 */
export const UtilizationStatusUpdateGameServerInput = {
  Available: "AVAILABLE",
  Utilized: "UTILIZED",
} as const;
export type UtilizationStatusUpdateGameServerInput =
  | (typeof UtilizationStatusUpdateGameServerInput)[keyof typeof UtilizationStatusUpdateGameServerInput]
  | (string & {});

export const utilizationStatusUpdateGameServerInputSchema: EnumSchema<UtilizationStatusUpdateGameServerInput> =
  s.enumOf<UtilizationStatusUpdateGameServerInput>(UtilizationStatusUpdateGameServerInput);
