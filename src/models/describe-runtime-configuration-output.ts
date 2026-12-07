import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runtimeConfigurationSchema, type RuntimeConfiguration } from "./runtime-configuration.js";

export type DescribeRuntimeConfigurationOutput = {
  runtimeConfiguration?: RuntimeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuntimeConfigurationOutputSchema: Schema<DescribeRuntimeConfigurationOutput> =
  s.object<DescribeRuntimeConfigurationOutput>(
    {
      runtimeConfiguration: s.optional(s.lazy(() => runtimeConfigurationSchema)),
      _keysMap: {
        runtimeConfiguration: "RuntimeConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
