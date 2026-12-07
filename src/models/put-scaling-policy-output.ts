import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutScalingPolicyOutput = {
  /**
   * A descriptive label that is associated with a fleet's scaling policy. Policy names do not need
   * to be unique.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putScalingPolicyOutputSchema: Schema<PutScalingPolicyOutput> = s.object<PutScalingPolicyOutput>(
  {
    name: s.optional(s.string()),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
