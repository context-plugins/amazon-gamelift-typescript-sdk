import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method to use to terminate the game session. Available methods include:
 * TRIGGER_ON_PROCESS_TERMINATE – Prompts the Amazon GameLift Servers service to send an
 * OnProcessTerminate() callback to the server process and initiate the normal game session shutdown
 * sequence. The OnProcessTerminate method, which is implemented in the game server code, must
 * include a call to the server SDK action ProcessEnding(), which is how the server process signals
 * to Amazon GameLift Servers that a game session is ending. If the server process doesn't call
 * ProcessEnding(), the game session termination won't conclu
 */
export const TerminationMode = {
  TriggerOnProcessTerminate: "TRIGGER_ON_PROCESS_TERMINATE",
  ForceTerminate: "FORCE_TERMINATE",
} as const;
export type TerminationMode = (typeof TerminationMode)[keyof typeof TerminationMode] | (string & {});

export const terminationModeSchema: EnumSchema<TerminationMode> = s.enumOf<TerminationMode>(TerminationMode);
