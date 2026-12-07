import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFleetDeploymentInput = {
  /** A unique identifier for the container fleet. You can use either the fleet ID or ARN value. */
  fleetId: string;
  /** A unique identifier for the deployment to return information for. */
  deploymentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetDeploymentInputSchema: Schema<DescribeFleetDeploymentInput> =
  s.object<DescribeFleetDeploymentInput>(
    {
      fleetId: s.string(),
      deploymentId: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        deploymentId: "DeploymentId",
      },
    },
    { additionalProperties: s.json() },
  );
