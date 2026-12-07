import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runtimeConfigurationSchema, type RuntimeConfiguration } from "./runtime-configuration.js";

export type UpdateRuntimeConfigurationInput = {
  /**
   * A unique identifier for the fleet to update runtime configuration for. You can use either the
   * fleet ID or ARN value.
   */
  fleetId: string;
  runtimeConfiguration: RuntimeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRuntimeConfigurationInputSchema: Schema<UpdateRuntimeConfigurationInput> =
  s.object<UpdateRuntimeConfigurationInput>(
    {
      fleetId: s.string(),
      runtimeConfiguration: runtimeConfigurationSchema,
      _keysMap: {
        fleetId: "FleetId",
        runtimeConfiguration: "RuntimeConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
