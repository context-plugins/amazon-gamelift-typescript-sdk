import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2InstanceCounts = {
  /**
   * Requested number of active instances. Amazon GameLift Servers takes action as needed to
   * maintain the desired number of instances. Capacity is scaled up or down by changing the desired
   * instances. A change in the desired instances value can take up to 1 minute to be reflected when
   * viewing a fleet's capacity settings.
   */
  desired?: number;
  /** The minimum instance count value allowed. */
  minimum?: number;
  /** The maximum instance count value allowed. */
  maximum?: number;
  /** Number of instances that are starting but not yet active. */
  pending?: number;
  /** Actual number of instances that are ready to host game sessions. */
  active?: number;
  /** Number of active instances that are not currently hosting a game session. */
  idle?: number;
  /** Number of instances that are no longer active but haven't yet been terminated. */
  terminating?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceCountsSchema: Schema<Ec2InstanceCounts> = s.object<Ec2InstanceCounts>(
  {
    desired: s.optional(s.int()),
    minimum: s.optional(s.int()),
    maximum: s.optional(s.int()),
    pending: s.optional(s.int()),
    active: s.optional(s.int()),
    idle: s.optional(s.int()),
    terminating: s.optional(s.int()),
    _keysMap: {
      desired: "DESIRED",
      minimum: "MINIMUM",
      maximum: "MAXIMUM",
      pending: "PENDING",
      active: "ACTIVE",
      idle: "IDLE",
      terminating: "TERMINATING",
    },
  },
  { additionalProperties: s.json() },
);
