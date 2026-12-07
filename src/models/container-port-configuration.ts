import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerPortRangeSchema, type ContainerPortRange } from "./container-port-range.js";

export type ContainerPortConfiguration = {
  /**
   * A set of one or more container port number ranges. The ranges can't overlap if the ranges'
   * network protocols are the same. Overlapping ranges with different protocols is allowed but not
   * recommended.
   */
  containerPortRanges: ContainerPortRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerPortConfigurationSchema: Schema<ContainerPortConfiguration> =
  s.object<ContainerPortConfiguration>(
    {
      containerPortRanges: s.array(s.lazy(() => containerPortRangeSchema)),
      _keysMap: {
        containerPortRanges: "ContainerPortRanges",
      },
    },
    { additionalProperties: s.json() },
  );
