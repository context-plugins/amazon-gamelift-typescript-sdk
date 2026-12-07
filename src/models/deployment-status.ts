import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the fleet deployment. For per-location status, see LocationalDeployment. PENDING --
 * Amazon GameLift Servers has accepted the deployment and hasn't started it yet. IN_PROGRESS -- The
 * deployment is in progress. This status covers validation as well as the replacement of the
 * fleet's containers. IMPAIRED -- The deployment failed validation, and the fleet kept the
 * containers that failed validation so that you can inspect them. A deployment reaches this status
 * when its impairment strategy is MAINTAIN. COMPLETE -- The deployment has completed successfully
 * in every fleet location. ROLLBA
 */
export const DeploymentStatus = {
  InProgress: "IN_PROGRESS",
  Impaired: "IMPAIRED",
  Complete: "COMPLETE",
  RollbackInProgress: "ROLLBACK_IN_PROGRESS",
  RollbackComplete: "ROLLBACK_COMPLETE",
  Cancelled: "CANCELLED",
  Pending: "PENDING",
} as const;
export type DeploymentStatus = (typeof DeploymentStatus)[keyof typeof DeploymentStatus] | (string & {});

export const deploymentStatusSchema: EnumSchema<DeploymentStatus> =
  s.enumOf<DeploymentStatus>(DeploymentStatus);
