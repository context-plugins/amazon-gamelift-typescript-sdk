import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentConfigurationSchema, type DeploymentConfiguration } from "./deployment-configuration.js";
import { deploymentStatusSchema, type DeploymentStatus } from "./deployment-status.js";

export type FleetDeployment = {
  /** A unique identifier for the deployment. */
  deploymentId?: string;
  /** A unique identifier for the container fleet. */
  fleetId?: string;
  /**
   * The unique identifier for the version of the game server container group definition that is
   * being deployed.
   */
  gameServerBinaryArn?: string;
  /**
   * The unique identifier for the version of the game server container group definition to roll
   * back to if deployment fails. Amazon GameLift Servers sets this property to the container group
   * definition version that the fleet used when it was last active.
   */
  rollbackGameServerBinaryArn?: string;
  /**
   * The unique identifier for the version of the per-instance container group definition that is
   * being deployed.
   */
  perInstanceBinaryArn?: string;
  /**
   * The unique identifier for the version of the per-instance container group definition to roll
   * back to if deployment fails. Amazon GameLift Servers sets this property to the container group
   * definition version that the fleet used when it was last active.
   */
  rollbackPerInstanceBinaryArn?: string;
  /**
   * The status of the fleet deployment. For per-location status, see LocationalDeployment. PENDING
   * -- Amazon GameLift Servers has accepted the deployment and hasn't started it yet. IN_PROGRESS
   * -- The deployment is in progress. This status covers validation as well as the replacement of
   * the fleet's containers. IMPAIRED -- The deployment failed validation, and the fleet kept the
   * containers that failed validation so that you can inspect them. A deployment reaches this
   * status when its impairment strategy is MAINTAIN. COMPLETE -- The deployment has completed
   * successfully in every fleet location. ROLLBA
   */
  deploymentStatus?: DeploymentStatus;
  deploymentConfiguration?: DeploymentConfiguration;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetDeploymentSchema: Schema<FleetDeployment> = s.object<FleetDeployment>(
  {
    deploymentId: s.optional(s.string()),
    fleetId: s.optional(s.string()),
    gameServerBinaryArn: s.optional(s.string()),
    rollbackGameServerBinaryArn: s.optional(s.string()),
    perInstanceBinaryArn: s.optional(s.string()),
    rollbackPerInstanceBinaryArn: s.optional(s.string()),
    deploymentStatus: s.optional(s.lazy(() => deploymentStatusSchema)),
    deploymentConfiguration: s.optional(s.lazy(() => deploymentConfigurationSchema)),
    creationTime: s.optional(s.dateTime()),
    _keysMap: {
      deploymentId: "DeploymentId",
      fleetId: "FleetId",
      gameServerBinaryArn: "GameServerBinaryArn",
      rollbackGameServerBinaryArn: "RollbackGameServerBinaryArn",
      perInstanceBinaryArn: "PerInstanceBinaryArn",
      rollbackPerInstanceBinaryArn: "RollbackPerInstanceBinaryArn",
      deploymentStatus: "DeploymentStatus",
      deploymentConfiguration: "DeploymentConfiguration",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
