import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of delete to perform. Options include the following: SAFE_DELETE – (default) Terminates
 * the game server group and Amazon EC2 Auto Scaling group only when it has no game servers that are
 * in UTILIZED status. FORCE_DELETE – Terminates the game server group, including all active game
 * servers regardless of their utilization status, and the Amazon EC2 Auto Scaling group. RETAIN –
 * Does a safe delete of the game server group but retains the Amazon EC2 Auto Scaling group as is.
 */
export const DeleteOption = {
  SafeDelete: "SAFE_DELETE",
  ForceDelete: "FORCE_DELETE",
  Retain: "RETAIN",
} as const;
export type DeleteOption = (typeof DeleteOption)[keyof typeof DeleteOption] | (string & {});

export const deleteOptionSchema: EnumSchema<DeleteOption> = s.enumOf<DeleteOption>(DeleteOption);
