import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deploymentStatusLocationalDeploymentSchema,
  type DeploymentStatusLocationalDeployment,
} from "./deployment-status-locational-deployment.js";

export type LocationalDeployment = {
  /**
   * The status of fleet deployment activity in the location. IN_PROGRESS -- The deployment is in
   * progress in the location. This status covers validation as well as the replacement of the
   * location's containers. IMPAIRED -- The deployment failed validation in the location, and the
   * location kept the containers that failed validation so that you can inspect them. A location
   * reaches this status when the deployment's impairment strategy is MAINTAIN. COMPLETE -- The
   * deployment has completed successfully in the location. ROLLBACK_IN_PROGRESS -- The deployment
   * failed and rollback has been initiated in the
   */
  deploymentStatus?: DeploymentStatusLocationalDeployment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationalDeploymentSchema: Schema<LocationalDeployment> = s.object<LocationalDeployment>(
  {
    deploymentStatus: s.optional(s.lazy(() => deploymentStatusLocationalDeploymentSchema)),
    _keysMap: {
      deploymentStatus: "DeploymentStatus",
    },
  },
  { additionalProperties: s.json() },
);
