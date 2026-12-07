import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterComputeInput = {
  /** A unique identifier for the fleet the compute resource is currently registered to. */
  fleetId: string;
  /**
   * The unique identifier of the compute resource to deregister. For an Anywhere fleet compute, use
   * the registered compute name.
   */
  computeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterComputeInputSchema: Schema<DeregisterComputeInput> = s.object<DeregisterComputeInput>(
  {
    fleetId: s.string(),
    computeName: s.string(),
    _keysMap: {
      fleetId: "FleetId",
      computeName: "ComputeName",
    },
  },
  { additionalProperties: s.json() },
);
