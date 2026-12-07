import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetDeploymentSchema, type FleetDeployment } from "./fleet-deployment.js";

export type ListFleetDeploymentsOutput = {
  /** The requested deployment information. */
  fleetDeployments?: FleetDeployment[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFleetDeploymentsOutputSchema: Schema<ListFleetDeploymentsOutput> =
  s.object<ListFleetDeploymentsOutput>(
    {
      fleetDeployments: s.optional(s.array(s.lazy(() => fleetDeploymentSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetDeployments: "FleetDeployments",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
