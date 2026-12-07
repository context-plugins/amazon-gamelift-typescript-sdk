import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Provides additional information about game session status. INTERRUPTED -- The game session was
 * hosted on an EC2 Spot instance that was reclaimed, causing the active game session to be stopped.
 * TRIGGERED_ON_PROCESS_TERMINATE – The game session was stopped by calling TerminateGameSession
 * with the termination mode TRIGGER_ON_PROCESS_TERMINATE. FORCE_TERMINATED – The game session was
 * stopped by calling TerminateGameSession with the termination mode FORCE_TERMINATE.
 */
export const StatusReason = {
  Interrupted: "INTERRUPTED",
  TriggeredOnProcessTerminate: "TRIGGERED_ON_PROCESS_TERMINATE",
  ForceTerminated: "FORCE_TERMINATED",
} as const;
export type StatusReason = (typeof StatusReason)[keyof typeof StatusReason] | (string & {});

export const statusReasonSchema: EnumSchema<StatusReason> = s.enumOf<StatusReason>(StatusReason);
