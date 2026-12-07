import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnywhereConfiguration = {
  /**
   * The cost to run your fleet per hour. Amazon GameLift Servers uses the provided cost of your
   * fleet to balance usage in queues. For more information about queues, see Setting up queues in
   * the Amazon GameLift Servers Developer Guide.
   */
  cost: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anywhereConfigurationSchema: Schema<AnywhereConfiguration> = s.object<AnywhereConfiguration>(
  {
    cost: s.string(),
    _keysMap: {
      cost: "Cost",
    },
  },
  { additionalProperties: s.json() },
);
