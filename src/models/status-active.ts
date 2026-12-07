import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusActive = {
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Connected: "CONNECTED",
  PendingClientReconnection: "PENDING_CLIENT_RECONNECTION",
  Reconnecting: "RECONNECTING",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Error: "ERROR",
} as const;
export type StatusActive = (typeof StatusActive)[keyof typeof StatusActive] | (string & {});

export const statusActiveSchema: EnumSchema<StatusActive> = s.enumOf<StatusActive>(StatusActive);
