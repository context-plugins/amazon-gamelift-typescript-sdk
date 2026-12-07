import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusReplicationStatusSchema, type StatusReplicationStatus } from "./status-replication-status.js";

export type ReplicationStatus = {
  /**
   * A location's name. For example, us-east-1. For a complete list of locations that Amazon
   * GameLift Streams supports, refer to Regions, quotas, and limitations in the Amazon GameLift
   * Streams Developer Guide.
   */
  location?: string;
  /** The current status of the replication process. */
  status?: StatusReplicationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationStatusSchema: Schema<ReplicationStatus> = s.object<ReplicationStatus>(
  {
    location: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusReplicationStatusSchema)),
    _keysMap: {
      location: "Location",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
