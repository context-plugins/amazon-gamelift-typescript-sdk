import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of fleet deployment activity in the location. IN_PROGRESS -- The deployment is in
 * progress in the location. This status covers validation as well as the replacement of the
 * location's containers. IMPAIRED -- The deployment failed validation in the location, and the
 * location kept the containers that failed validation so that you can inspect them. A location
 * reaches this status when the deployment's impairment strategy is MAINTAIN. COMPLETE -- The
 * deployment has completed successfully in the location. ROLLBACK_IN_PROGRESS -- The deployment
 * failed and rollback has been initiated in the
 */
export const DeploymentStatusLocationalDeployment = {
  InProgress: "IN_PROGRESS",
  Impaired: "IMPAIRED",
  Complete: "COMPLETE",
  RollbackInProgress: "ROLLBACK_IN_PROGRESS",
  RollbackComplete: "ROLLBACK_COMPLETE",
  Cancelled: "CANCELLED",
  Pending: "PENDING",
} as const;
export type DeploymentStatusLocationalDeployment =
  | (typeof DeploymentStatusLocationalDeployment)[keyof typeof DeploymentStatusLocationalDeployment]
  | (string & {});

export const deploymentStatusLocationalDeploymentSchema: EnumSchema<DeploymentStatusLocationalDeployment> =
  s.enumOf<DeploymentStatusLocationalDeployment>(DeploymentStatusLocationalDeployment);
