import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the stream session resource. ACTIVATING: The stream session is starting and
 * preparing to stream. ACTIVE: The stream session is ready and waiting for a client connection. A
 * client has ConnectionTimeoutSeconds (specified in StartStreamSession) from when the session
 * reaches ACTIVE state to establish a connection. If no client connects within this timeframe, the
 * session automatically terminates. CONNECTED: The stream session has a connected client. A session
 * will automatically terminate if there is no user input for 60 minutes, or if the maximum length
 * of a session specified
 */
export const StatusStreamSessionSummary = {
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Connected: "CONNECTED",
  PendingClientReconnection: "PENDING_CLIENT_RECONNECTION",
  Reconnecting: "RECONNECTING",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
  Error: "ERROR",
} as const;
export type StatusStreamSessionSummary =
  | (typeof StatusStreamSessionSummary)[keyof typeof StatusStreamSessionSummary]
  | (string & {});

export const statusStreamSessionSummarySchema: EnumSchema<StatusStreamSessionSummary> =
  s.enumOf<StatusStreamSessionSummary>(StatusStreamSessionSummary);
