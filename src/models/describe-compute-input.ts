import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeComputeInput = {
  /**
   * A unique identifier for the fleet that the compute belongs to. You can use either the fleet ID
   * or ARN value.
   */
  fleetId: string;
  /**
   * The unique identifier of the compute resource to retrieve properties for. For a managed
   * container fleet or Anywhere fleet, use a compute name. For an EC2 fleet, use an instance ID. To
   * retrieve a fleet's compute identifiers, call ListCompute.
   */
  computeName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComputeInputSchema: Schema<DescribeComputeInput> = s.object<DescribeComputeInput>(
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
