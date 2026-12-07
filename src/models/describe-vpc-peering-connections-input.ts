import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeVpcPeeringConnectionsInput = {
  /** A unique identifier for the fleet. You can use either the fleet ID or ARN value. */
  fleetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcPeeringConnectionsInputSchema: Schema<DescribeVpcPeeringConnectionsInput> =
  s.object<DescribeVpcPeeringConnectionsInput>(
    {
      fleetId: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
      },
    },
    { additionalProperties: s.json() },
  );
