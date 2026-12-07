import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of event being logged. Fleet state transition events: FLEET_CREATED -- A fleet resource
 * was successfully created with a status of NEW. Event messaging includes the fleet ID.
 * FLEET_STATE_DOWNLOADING -- Fleet status changed from NEW to DOWNLOADING. Amazon GameLift Servers
 * is downloading the compressed build and running install scripts. FLEET_STATE_VALIDATING -- Fleet
 * status changed from DOWNLOADING to VALIDATING. Amazon GameLift Servers has successfully installed
 * build and is now validating the build files. FLEET_STATE_BUILDING -- Fleet status changed from
 * VALIDATING to BUILDING. Amazon
 */
export const EventCode = {
  GenericEvent: "GENERIC_EVENT",
  FleetCreated: "FLEET_CREATED",
  FleetDeleted: "FLEET_DELETED",
  FleetExpired: "FLEET_EXPIRED",
  FleetScalingEvent: "FLEET_SCALING_EVENT",
  FleetStateDownloading: "FLEET_STATE_DOWNLOADING",
  FleetStateValidating: "FLEET_STATE_VALIDATING",
  FleetStateBuilding: "FLEET_STATE_BUILDING",
  FleetStateActivating: "FLEET_STATE_ACTIVATING",
  FleetStateActive: "FLEET_STATE_ACTIVE",
  FleetStateError: "FLEET_STATE_ERROR",
  FleetStatePending: "FLEET_STATE_PENDING",
  FleetStateCreating: "FLEET_STATE_CREATING",
  FleetStateCreated: "FLEET_STATE_CREATED",
  FleetStateUpdating: "FLEET_STATE_UPDATING",
  FleetInitializationFailed: "FLEET_INITIALIZATION_FAILED",
  FleetBinaryDownloadFailed: "FLEET_BINARY_DOWNLOAD_FAILED",
  FleetValidationLaunchPathNotFound: "FLEET_VALIDATION_LAUNCH_PATH_NOT_FOUND",
  FleetValidationExecutableRuntimeFailure: "FLEET_VALIDATION_EXECUTABLE_RUNTIME_FAILURE",
  FleetValidationTimedOut: "FLEET_VALIDATION_TIMED_OUT",
  FleetActivationFailed: "FLEET_ACTIVATION_FAILED",
  FleetActivationFailedNoInstances: "FLEET_ACTIVATION_FAILED_NO_INSTANCES",
  FleetNewGameSessionProtectionPolicyUpdated: "FLEET_NEW_GAME_SESSION_PROTECTION_POLICY_UPDATED",
  ServerProcessInvalidPath: "SERVER_PROCESS_INVALID_PATH",
  ServerProcessSdkInitializationTimeout: "SERVER_PROCESS_SDK_INITIALIZATION_TIMEOUT",
  ServerProcessProcessReadyTimeout: "SERVER_PROCESS_PROCESS_READY_TIMEOUT",
  ServerProcessCrashed: "SERVER_PROCESS_CRASHED",
  ServerProcessTerminatedUnhealthy: "SERVER_PROCESS_TERMINATED_UNHEALTHY",
  ServerProcessForceTerminated: "SERVER_PROCESS_FORCE_TERMINATED",
  ServerProcessProcessExitTimeout: "SERVER_PROCESS_PROCESS_EXIT_TIMEOUT",
  ServerProcessSdkInitializationFailed: "SERVER_PROCESS_SDK_INITIALIZATION_FAILED",
  ServerProcessMisconfiguredContainerPort: "SERVER_PROCESS_MISCONFIGURED_CONTAINER_PORT",
  GameSessionActivationTimeout: "GAME_SESSION_ACTIVATION_TIMEOUT",
  FleetCreationExtractingBuild: "FLEET_CREATION_EXTRACTING_BUILD",
  FleetCreationRunningInstaller: "FLEET_CREATION_RUNNING_INSTALLER",
  FleetCreationValidatingRuntimeConfig: "FLEET_CREATION_VALIDATING_RUNTIME_CONFIG",
  FleetVpcPeeringSucceeded: "FLEET_VPC_PEERING_SUCCEEDED",
  FleetVpcPeeringFailed: "FLEET_VPC_PEERING_FAILED",
  FleetVpcPeeringDeleted: "FLEET_VPC_PEERING_DELETED",
  InstanceInterrupted: "INSTANCE_INTERRUPTED",
  InstanceRecycled: "INSTANCE_RECYCLED",
  InstanceReplacedUnhealthy: "INSTANCE_REPLACED_UNHEALTHY",
  FleetCreationCompletedInstaller: "FLEET_CREATION_COMPLETED_INSTALLER",
  FleetCreationFailedInstaller: "FLEET_CREATION_FAILED_INSTALLER",
  ComputeLogUploadFailed: "COMPUTE_LOG_UPLOAD_FAILED",
  GameServerContainerGroupCrashed: "GAME_SERVER_CONTAINER_GROUP_CRASHED",
  PerInstanceContainerGroupCrashed: "PER_INSTANCE_CONTAINER_GROUP_CRASHED",
  GameServerContainerGroupReplacedUnhealthy: "GAME_SERVER_CONTAINER_GROUP_REPLACED_UNHEALTHY",
  LocationStatePending: "LOCATION_STATE_PENDING",
  LocationStateCreating: "LOCATION_STATE_CREATING",
  LocationStateCreated: "LOCATION_STATE_CREATED",
  LocationStateActivating: "LOCATION_STATE_ACTIVATING",
  LocationStateActive: "LOCATION_STATE_ACTIVE",
  LocationStateUpdating: "LOCATION_STATE_UPDATING",
  LocationStateError: "LOCATION_STATE_ERROR",
  LocationStateDeleting: "LOCATION_STATE_DELETING",
  LocationStateDeleted: "LOCATION_STATE_DELETED",
} as const;
export type EventCode = (typeof EventCode)[keyof typeof EventCode] | (string & {});

export const eventCodeSchema: EnumSchema<EventCode> = s.enumOf<EventCode>(EventCode);
