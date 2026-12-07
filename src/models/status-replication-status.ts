import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the replication process. */
export const StatusReplicationStatus = {
  Replicating: "REPLICATING",
  Completed: "COMPLETED",
} as const;
export type StatusReplicationStatus =
  | (typeof StatusReplicationStatus)[keyof typeof StatusReplicationStatus]
  | (string & {});

export const statusReplicationStatusSchema: EnumSchema<StatusReplicationStatus> =
  s.enumOf<StatusReplicationStatus>(StatusReplicationStatus);
