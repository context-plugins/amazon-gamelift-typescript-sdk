import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlayerLatencyPolicy = {
  /**
   * The maximum latency value that is allowed for any player, in milliseconds. All policies must
   * have a value set for this property.
   */
  maximumIndividualPlayerLatencyMilliseconds?: number;
  /**
   * The length of time, in seconds, that the policy is enforced while placing a new game session. A
   * null value for this property means that the policy is enforced until the queue times out.
   */
  policyDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const playerLatencyPolicySchema: Schema<PlayerLatencyPolicy> = s.object<PlayerLatencyPolicy>(
  {
    maximumIndividualPlayerLatencyMilliseconds: s.optional(s.int()),
    policyDurationSeconds: s.optional(s.int()),
    _keysMap: {
      maximumIndividualPlayerLatencyMilliseconds: "MaximumIndividualPlayerLatencyMilliseconds",
      policyDurationSeconds: "PolicyDurationSeconds",
    },
  },
  { additionalProperties: s.json() },
);
