import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStatusSchema, type InstanceStatus } from "./instance-status.js";

export type ClaimFilterOption = {
  /**
   * List of instance statuses that game servers may be claimed on. If provided, the list must
   * contain the ACTIVE status.
   */
  instanceStatuses?: InstanceStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const claimFilterOptionSchema: Schema<ClaimFilterOption> = s.object<ClaimFilterOption>(
  {
    instanceStatuses: s.optional(s.array(s.lazy(() => instanceStatusSchema))),
    _keysMap: {
      instanceStatuses: "InstanceStatuses",
    },
  },
  { additionalProperties: s.json() },
);
