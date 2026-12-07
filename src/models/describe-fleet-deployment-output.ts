import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetDeploymentSchema, type FleetDeployment } from "./fleet-deployment.js";
import { locationalDeploymentSchema, type LocationalDeployment } from "./locational-deployment.js";

export type DescribeFleetDeploymentOutput = {
  fleetDeployment?: FleetDeployment;
  /**
   * If the deployment is for a multi-location fleet, the requests returns the deployment status in
   * each fleet location.
   */
  locationalDeployments?: Record<string, LocationalDeployment>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetDeploymentOutputSchema: Schema<DescribeFleetDeploymentOutput> =
  s.object<DescribeFleetDeploymentOutput>(
    {
      fleetDeployment: s.optional(s.lazy(() => fleetDeploymentSchema)),
      locationalDeployments: s.optional(
        s.record(
          s.string(),
          s.lazy(() => locationalDeploymentSchema),
        ),
      ),
      _keysMap: {
        fleetDeployment: "FleetDeployment",
        locationalDeployments: "LocationalDeployments",
      },
    },
    { additionalProperties: s.json() },
  );
