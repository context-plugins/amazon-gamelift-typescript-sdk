import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetComputeAccessInput = {
  /**
   * A unique identifier for the fleet that holds the compute resource that you want to connect to.
   * You can use either the fleet ID or ARN value.
   */
  fleetId: string;
  /**
   * A unique identifier for the compute resource that you want to connect to. For an EC2 fleet, use
   * an instance ID. For a managed container fleet, use a compute name. You can retrieve a fleet's
   * compute names by calling ListCompute.
   */
  computeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getComputeAccessInputSchema: Schema<GetComputeAccessInput> = s.object<GetComputeAccessInput>(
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
