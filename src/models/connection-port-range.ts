import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionPortRange = {
  /** Starting value for the port range. */
  fromPort: number;
  /**
   * Ending value for the port. Port numbers are end-inclusive. This value must be equal to or
   * greater than FromPort.
   */
  toPort: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionPortRangeSchema: Schema<ConnectionPortRange> = s.object<ConnectionPortRange>(
  {
    fromPort: s.int(),
    toPort: s.int(),
    _keysMap: {
      fromPort: "FromPort",
      toPort: "ToPort",
    },
  },
  { additionalProperties: s.json() },
);
