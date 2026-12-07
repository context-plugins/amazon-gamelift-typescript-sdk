export { AmazonGameliftClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AmazonGamelift } from "./resources/amazon-gamelift.js";
export { Applications } from "./resources/applications.js";
export { ContainerFleetApi } from "./resources/container-fleet-api.js";
export { ContainerGroupDefinitionApi } from "./resources/container-group-definition-api.js";
export { Operations } from "./resources/operations.js";
export { Streamgroups } from "./resources/streamgroups.js";
export { Streamsessions } from "./resources/streamsessions.js";
export { Streamurls } from "./resources/streamurls.js";

export { acceptMatchInputSchema, type AcceptMatchInput } from "./models/accept-match-input.js";
export { AcceptanceType, acceptanceTypeSchema } from "./models/acceptance-type.js";
export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { AccessLevel, accessLevelSchema } from "./models/access-level.js";
export { Action, actionSchema } from "./models/action.js";
export {
  addStreamGroupLocationsOutputSchema,
  type AddStreamGroupLocationsOutput,
} from "./models/add-stream-group-locations-output.js";
export { aliasSchema, type Alias } from "./models/alias.js";
export { anywhereConfigurationSchema, type AnywhereConfiguration } from "./models/anywhere-configuration.js";
export { applicationSummarySchema, type ApplicationSummary } from "./models/application-summary.js";
export { applicationsRequestSchema, type ApplicationsRequest } from "./models/applications-request.js";
export {
  applicationsRequestUpdateApplicationSchema,
  type ApplicationsRequestUpdateApplication,
} from "./models/applications-request-update-application.js";
export {
  associateApplicationsOutputSchema,
  type AssociateApplicationsOutput,
} from "./models/associate-applications-output.js";
export { attributeValueSchema, type AttributeValue } from "./models/attribute-value.js";
export { awsCredentialsSchema, type AwsCredentials } from "./models/aws-credentials.js";
export { BackfillMode, backfillModeSchema } from "./models/backfill-mode.js";
export {
  BackfillModeMatchmakingConfiguration,
  backfillModeMatchmakingConfigurationSchema,
} from "./models/backfill-mode-matchmaking-configuration.js";
export {
  BackfillModeUpdateMatchmakingConfigurationInput,
  backfillModeUpdateMatchmakingConfigurationInputSchema,
} from "./models/backfill-mode-update-matchmaking-configuration-input.js";
export { BalancingStrategy, balancingStrategySchema } from "./models/balancing-strategy.js";
export { BillingType, billingTypeSchema } from "./models/billing-type.js";
export {
  BillingTypeCreateContainerFleetInput,
  billingTypeCreateContainerFleetInputSchema,
} from "./models/billing-type-create-container-fleet-input.js";
export { buildSchema, type Build } from "./models/build.js";
export {
  certificateConfigurationSchema,
  type CertificateConfiguration,
} from "./models/certificate-configuration.js";
export { CertificateType, certificateTypeSchema } from "./models/certificate-type.js";
export { claimFilterOptionSchema, type ClaimFilterOption } from "./models/claim-filter-option.js";
export { claimGameServerInputSchema, type ClaimGameServerInput } from "./models/claim-game-server-input.js";
export {
  claimGameServerOutputSchema,
  type ClaimGameServerOutput,
} from "./models/claim-game-server-output.js";
export { ClaimStatus, claimStatusSchema } from "./models/claim-status.js";
export { ComparisonOperator, comparisonOperatorSchema } from "./models/comparison-operator.js";
export {
  ComparisonOperatorPutScalingPolicyInput,
  comparisonOperatorPutScalingPolicyInputSchema,
} from "./models/comparison-operator-put-scaling-policy-input.js";
export { computeSchema, type Compute } from "./models/compute.js";
export { ComputeStatus, computeStatusSchema } from "./models/compute-status.js";
export {
  ComputeStatusListComputeInput,
  computeStatusListComputeInputSchema,
} from "./models/compute-status-list-compute-input.js";
export { ComputeType, computeTypeSchema } from "./models/compute-type.js";
export {
  ComputeTypeFleetAttributes,
  computeTypeFleetAttributesSchema,
} from "./models/compute-type-fleet-attributes.js";
export { Condition, conditionSchema } from "./models/condition.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export { connectionPortRangeSchema, type ConnectionPortRange } from "./models/connection-port-range.js";
export { containerAttributeSchema, type ContainerAttribute } from "./models/container-attribute.js";
export { containerDependencySchema, type ContainerDependency } from "./models/container-dependency.js";
export { containerEnvironmentSchema, type ContainerEnvironment } from "./models/container-environment.js";
export { containerFleetSchema, type ContainerFleet } from "./models/container-fleet.js";
export {
  containerFleetLocationAttributesSchema,
  type ContainerFleetLocationAttributes,
} from "./models/container-fleet-location-attributes.js";
export {
  containerGroupDefinitionSchema,
  type ContainerGroupDefinition,
} from "./models/container-group-definition.js";
export {
  containerGroupDefinitionAmazonGameLiftOperationsApiSchema,
  type ContainerGroupDefinitionAmazonGameLiftOperationsApi,
} from "./models/container-group-definition-amazon-game-lift-operations-api.js";
export {
  containerGroupPortMappingSchema,
  type ContainerGroupPortMapping,
} from "./models/container-group-port-mapping.js";
export { ContainerGroupType, containerGroupTypeSchema } from "./models/container-group-type.js";
export {
  ContainerGroupTypeCreateContainerGroupDefinitionInput,
  containerGroupTypeCreateContainerGroupDefinitionInputSchema,
} from "./models/container-group-type-create-container-group-definition-input.js";
export {
  ContainerGroupTypeDescribeContainerGroupPortMappingsInput,
  containerGroupTypeDescribeContainerGroupPortMappingsInputSchema,
} from "./models/container-group-type-describe-container-group-port-mappings-input.js";
export {
  ContainerGroupTypeDescribeContainerGroupPortMappingsOutput,
  containerGroupTypeDescribeContainerGroupPortMappingsOutputSchema,
} from "./models/container-group-type-describe-container-group-port-mappings-output.js";
export {
  ContainerGroupTypeListContainerGroupDefinitionsInput,
  containerGroupTypeListContainerGroupDefinitionsInputSchema,
} from "./models/container-group-type-list-container-group-definitions-input.js";
export { containerHealthCheckSchema, type ContainerHealthCheck } from "./models/container-health-check.js";
export { containerIdentifierSchema, type ContainerIdentifier } from "./models/container-identifier.js";
export { containerMountPointSchema, type ContainerMountPoint } from "./models/container-mount-point.js";
export {
  containerPortConfigurationSchema,
  type ContainerPortConfiguration,
} from "./models/container-port-configuration.js";
export { containerPortMappingSchema, type ContainerPortMapping } from "./models/container-port-mapping.js";
export { containerPortRangeSchema, type ContainerPortRange } from "./models/container-port-range.js";
export { createAliasInputSchema, type CreateAliasInput } from "./models/create-alias-input.js";
export { createAliasOutputSchema, type CreateAliasOutput } from "./models/create-alias-output.js";
export {
  createApplicationOutputSchema,
  type CreateApplicationOutput,
} from "./models/create-application-output.js";
export { createBuildInputSchema, type CreateBuildInput } from "./models/create-build-input.js";
export { createBuildOutputSchema, type CreateBuildOutput } from "./models/create-build-output.js";
export {
  createContainerFleetInputSchema,
  type CreateContainerFleetInput,
} from "./models/create-container-fleet-input.js";
export {
  createContainerFleetOutputSchema,
  type CreateContainerFleetOutput,
} from "./models/create-container-fleet-output.js";
export {
  createContainerGroupDefinitionInputSchema,
  type CreateContainerGroupDefinitionInput,
} from "./models/create-container-group-definition-input.js";
export {
  createContainerGroupDefinitionOutputSchema,
  type CreateContainerGroupDefinitionOutput,
} from "./models/create-container-group-definition-output.js";
export { createFleetInputSchema, type CreateFleetInput } from "./models/create-fleet-input.js";
export {
  createFleetLocationsInputSchema,
  type CreateFleetLocationsInput,
} from "./models/create-fleet-locations-input.js";
export {
  createFleetLocationsOutputSchema,
  type CreateFleetLocationsOutput,
} from "./models/create-fleet-locations-output.js";
export { createFleetOutputSchema, type CreateFleetOutput } from "./models/create-fleet-output.js";
export {
  createGameServerGroupInputSchema,
  type CreateGameServerGroupInput,
} from "./models/create-game-server-group-input.js";
export {
  createGameServerGroupOutputSchema,
  type CreateGameServerGroupOutput,
} from "./models/create-game-server-group-output.js";
export {
  createGameSessionInputSchema,
  type CreateGameSessionInput,
} from "./models/create-game-session-input.js";
export {
  createGameSessionOutputSchema,
  type CreateGameSessionOutput,
} from "./models/create-game-session-output.js";
export {
  createGameSessionQueueInputSchema,
  type CreateGameSessionQueueInput,
} from "./models/create-game-session-queue-input.js";
export {
  createGameSessionQueueOutputSchema,
  type CreateGameSessionQueueOutput,
} from "./models/create-game-session-queue-output.js";
export { createLocationInputSchema, type CreateLocationInput } from "./models/create-location-input.js";
export { createLocationOutputSchema, type CreateLocationOutput } from "./models/create-location-output.js";
export {
  createMatchmakingConfigurationInputSchema,
  type CreateMatchmakingConfigurationInput,
} from "./models/create-matchmaking-configuration-input.js";
export {
  createMatchmakingConfigurationOutputSchema,
  type CreateMatchmakingConfigurationOutput,
} from "./models/create-matchmaking-configuration-output.js";
export {
  createMatchmakingRuleSetInputSchema,
  type CreateMatchmakingRuleSetInput,
} from "./models/create-matchmaking-rule-set-input.js";
export {
  createMatchmakingRuleSetOutputSchema,
  type CreateMatchmakingRuleSetOutput,
} from "./models/create-matchmaking-rule-set-output.js";
export {
  createPlayerSessionInputSchema,
  type CreatePlayerSessionInput,
} from "./models/create-player-session-input.js";
export {
  createPlayerSessionOutputSchema,
  type CreatePlayerSessionOutput,
} from "./models/create-player-session-output.js";
export {
  createPlayerSessionsInputSchema,
  type CreatePlayerSessionsInput,
} from "./models/create-player-sessions-input.js";
export {
  createPlayerSessionsOutputSchema,
  type CreatePlayerSessionsOutput,
} from "./models/create-player-sessions-output.js";
export { createScriptInputSchema, type CreateScriptInput } from "./models/create-script-input.js";
export { createScriptOutputSchema, type CreateScriptOutput } from "./models/create-script-output.js";
export {
  createStreamGroupOutputSchema,
  type CreateStreamGroupOutput,
} from "./models/create-stream-group-output.js";
export {
  createStreamSessionAdminShellOutputSchema,
  type CreateStreamSessionAdminShellOutput,
} from "./models/create-stream-session-admin-shell-output.js";
export {
  createStreamSessionConnectionOutputSchema,
  type CreateStreamSessionConnectionOutput,
} from "./models/create-stream-session-connection-output.js";
export {
  createStreamUrlOutputSchema,
  type CreateStreamUrlOutput,
} from "./models/create-stream-url-output.js";
export {
  createVpcPeeringAuthorizationInputSchema,
  type CreateVpcPeeringAuthorizationInput,
} from "./models/create-vpc-peering-authorization-input.js";
export {
  createVpcPeeringAuthorizationOutputSchema,
  type CreateVpcPeeringAuthorizationOutput,
} from "./models/create-vpc-peering-authorization-output.js";
export {
  createVpcPeeringConnectionInputSchema,
  type CreateVpcPeeringConnectionInput,
} from "./models/create-vpc-peering-connection-input.js";
export { defaultApplicationSchema, type DefaultApplication } from "./models/default-application.js";
export { deleteAliasInputSchema, type DeleteAliasInput } from "./models/delete-alias-input.js";
export { deleteBuildInputSchema, type DeleteBuildInput } from "./models/delete-build-input.js";
export {
  deleteContainerFleetInputSchema,
  type DeleteContainerFleetInput,
} from "./models/delete-container-fleet-input.js";
export {
  deleteContainerGroupDefinitionInputSchema,
  type DeleteContainerGroupDefinitionInput,
} from "./models/delete-container-group-definition-input.js";
export { deleteFleetInputSchema, type DeleteFleetInput } from "./models/delete-fleet-input.js";
export {
  deleteFleetLocationsInputSchema,
  type DeleteFleetLocationsInput,
} from "./models/delete-fleet-locations-input.js";
export {
  deleteFleetLocationsOutputSchema,
  type DeleteFleetLocationsOutput,
} from "./models/delete-fleet-locations-output.js";
export {
  deleteGameServerGroupInputSchema,
  type DeleteGameServerGroupInput,
} from "./models/delete-game-server-group-input.js";
export {
  deleteGameServerGroupOutputSchema,
  type DeleteGameServerGroupOutput,
} from "./models/delete-game-server-group-output.js";
export {
  deleteGameSessionQueueInputSchema,
  type DeleteGameSessionQueueInput,
} from "./models/delete-game-session-queue-input.js";
export { deleteLocationInputSchema, type DeleteLocationInput } from "./models/delete-location-input.js";
export {
  deleteMatchmakingConfigurationInputSchema,
  type DeleteMatchmakingConfigurationInput,
} from "./models/delete-matchmaking-configuration-input.js";
export {
  deleteMatchmakingRuleSetInputSchema,
  type DeleteMatchmakingRuleSetInput,
} from "./models/delete-matchmaking-rule-set-input.js";
export { DeleteOption, deleteOptionSchema } from "./models/delete-option.js";
export {
  deleteScalingPolicyInputSchema,
  type DeleteScalingPolicyInput,
} from "./models/delete-scaling-policy-input.js";
export { deleteScriptInputSchema, type DeleteScriptInput } from "./models/delete-script-input.js";
export {
  deleteVpcPeeringAuthorizationInputSchema,
  type DeleteVpcPeeringAuthorizationInput,
} from "./models/delete-vpc-peering-authorization-input.js";
export {
  deleteVpcPeeringConnectionInputSchema,
  type DeleteVpcPeeringConnectionInput,
} from "./models/delete-vpc-peering-connection-input.js";
export {
  deploymentConfigurationSchema,
  type DeploymentConfiguration,
} from "./models/deployment-configuration.js";
export { deploymentDetailsSchema, type DeploymentDetails } from "./models/deployment-details.js";
export { DeploymentStatus, deploymentStatusSchema } from "./models/deployment-status.js";
export {
  DeploymentStatusLocationalDeployment,
  deploymentStatusLocationalDeploymentSchema,
} from "./models/deployment-status-locational-deployment.js";
export {
  deregisterComputeInputSchema,
  type DeregisterComputeInput,
} from "./models/deregister-compute-input.js";
export {
  deregisterGameServerInputSchema,
  type DeregisterGameServerInput,
} from "./models/deregister-game-server-input.js";
export { describeAliasInputSchema, type DescribeAliasInput } from "./models/describe-alias-input.js";
export { describeAliasOutputSchema, type DescribeAliasOutput } from "./models/describe-alias-output.js";
export { describeBuildInputSchema, type DescribeBuildInput } from "./models/describe-build-input.js";
export { describeBuildOutputSchema, type DescribeBuildOutput } from "./models/describe-build-output.js";
export { describeComputeInputSchema, type DescribeComputeInput } from "./models/describe-compute-input.js";
export { describeComputeOutputSchema, type DescribeComputeOutput } from "./models/describe-compute-output.js";
export {
  describeContainerFleetInputSchema,
  type DescribeContainerFleetInput,
} from "./models/describe-container-fleet-input.js";
export {
  describeContainerFleetOutputSchema,
  type DescribeContainerFleetOutput,
} from "./models/describe-container-fleet-output.js";
export {
  describeContainerGroupDefinitionInputSchema,
  type DescribeContainerGroupDefinitionInput,
} from "./models/describe-container-group-definition-input.js";
export {
  describeContainerGroupDefinitionOutputSchema,
  type DescribeContainerGroupDefinitionOutput,
} from "./models/describe-container-group-definition-output.js";
export {
  describeContainerGroupPortMappingsInputSchema,
  type DescribeContainerGroupPortMappingsInput,
} from "./models/describe-container-group-port-mappings-input.js";
export {
  describeContainerGroupPortMappingsOutputSchema,
  type DescribeContainerGroupPortMappingsOutput,
} from "./models/describe-container-group-port-mappings-output.js";
export {
  describeEc2InstanceLimitsInputSchema,
  type DescribeEc2InstanceLimitsInput,
} from "./models/describe-ec2-instance-limits-input.js";
export {
  describeEc2InstanceLimitsOutputSchema,
  type DescribeEc2InstanceLimitsOutput,
} from "./models/describe-ec2-instance-limits-output.js";
export {
  describeFleetAttributesInputSchema,
  type DescribeFleetAttributesInput,
} from "./models/describe-fleet-attributes-input.js";
export {
  describeFleetAttributesOutputSchema,
  type DescribeFleetAttributesOutput,
} from "./models/describe-fleet-attributes-output.js";
export {
  describeFleetCapacityInputSchema,
  type DescribeFleetCapacityInput,
} from "./models/describe-fleet-capacity-input.js";
export {
  describeFleetCapacityOutputSchema,
  type DescribeFleetCapacityOutput,
} from "./models/describe-fleet-capacity-output.js";
export {
  describeFleetDeploymentInputSchema,
  type DescribeFleetDeploymentInput,
} from "./models/describe-fleet-deployment-input.js";
export {
  describeFleetDeploymentOutputSchema,
  type DescribeFleetDeploymentOutput,
} from "./models/describe-fleet-deployment-output.js";
export {
  describeFleetEventsInputSchema,
  type DescribeFleetEventsInput,
} from "./models/describe-fleet-events-input.js";
export {
  describeFleetEventsOutputSchema,
  type DescribeFleetEventsOutput,
} from "./models/describe-fleet-events-output.js";
export {
  describeFleetLocationAttributesInputSchema,
  type DescribeFleetLocationAttributesInput,
} from "./models/describe-fleet-location-attributes-input.js";
export {
  describeFleetLocationAttributesOutputSchema,
  type DescribeFleetLocationAttributesOutput,
} from "./models/describe-fleet-location-attributes-output.js";
export {
  describeFleetLocationCapacityInputSchema,
  type DescribeFleetLocationCapacityInput,
} from "./models/describe-fleet-location-capacity-input.js";
export {
  describeFleetLocationCapacityOutputSchema,
  type DescribeFleetLocationCapacityOutput,
} from "./models/describe-fleet-location-capacity-output.js";
export {
  describeFleetLocationUtilizationInputSchema,
  type DescribeFleetLocationUtilizationInput,
} from "./models/describe-fleet-location-utilization-input.js";
export {
  describeFleetLocationUtilizationOutputSchema,
  type DescribeFleetLocationUtilizationOutput,
} from "./models/describe-fleet-location-utilization-output.js";
export {
  describeFleetPortSettingsInputSchema,
  type DescribeFleetPortSettingsInput,
} from "./models/describe-fleet-port-settings-input.js";
export {
  describeFleetPortSettingsOutputSchema,
  type DescribeFleetPortSettingsOutput,
} from "./models/describe-fleet-port-settings-output.js";
export {
  describeFleetUtilizationInputSchema,
  type DescribeFleetUtilizationInput,
} from "./models/describe-fleet-utilization-input.js";
export {
  describeFleetUtilizationOutputSchema,
  type DescribeFleetUtilizationOutput,
} from "./models/describe-fleet-utilization-output.js";
export {
  describeGameServerGroupInputSchema,
  type DescribeGameServerGroupInput,
} from "./models/describe-game-server-group-input.js";
export {
  describeGameServerGroupOutputSchema,
  type DescribeGameServerGroupOutput,
} from "./models/describe-game-server-group-output.js";
export {
  describeGameServerInputSchema,
  type DescribeGameServerInput,
} from "./models/describe-game-server-input.js";
export {
  describeGameServerInstancesInputSchema,
  type DescribeGameServerInstancesInput,
} from "./models/describe-game-server-instances-input.js";
export {
  describeGameServerInstancesOutputSchema,
  type DescribeGameServerInstancesOutput,
} from "./models/describe-game-server-instances-output.js";
export {
  describeGameServerOutputSchema,
  type DescribeGameServerOutput,
} from "./models/describe-game-server-output.js";
export {
  describeGameSessionDetailsInputSchema,
  type DescribeGameSessionDetailsInput,
} from "./models/describe-game-session-details-input.js";
export {
  describeGameSessionDetailsOutputSchema,
  type DescribeGameSessionDetailsOutput,
} from "./models/describe-game-session-details-output.js";
export {
  describeGameSessionPlacementInputSchema,
  type DescribeGameSessionPlacementInput,
} from "./models/describe-game-session-placement-input.js";
export {
  describeGameSessionPlacementOutputSchema,
  type DescribeGameSessionPlacementOutput,
} from "./models/describe-game-session-placement-output.js";
export {
  describeGameSessionQueuesInputSchema,
  type DescribeGameSessionQueuesInput,
} from "./models/describe-game-session-queues-input.js";
export {
  describeGameSessionQueuesOutputSchema,
  type DescribeGameSessionQueuesOutput,
} from "./models/describe-game-session-queues-output.js";
export {
  describeGameSessionsInputSchema,
  type DescribeGameSessionsInput,
} from "./models/describe-game-sessions-input.js";
export {
  describeGameSessionsOutputSchema,
  type DescribeGameSessionsOutput,
} from "./models/describe-game-sessions-output.js";
export {
  describeInstancesInputSchema,
  type DescribeInstancesInput,
} from "./models/describe-instances-input.js";
export {
  describeInstancesOutputSchema,
  type DescribeInstancesOutput,
} from "./models/describe-instances-output.js";
export {
  describeMatchmakingConfigurationsInputSchema,
  type DescribeMatchmakingConfigurationsInput,
} from "./models/describe-matchmaking-configurations-input.js";
export {
  describeMatchmakingConfigurationsOutputSchema,
  type DescribeMatchmakingConfigurationsOutput,
} from "./models/describe-matchmaking-configurations-output.js";
export {
  describeMatchmakingInputSchema,
  type DescribeMatchmakingInput,
} from "./models/describe-matchmaking-input.js";
export {
  describeMatchmakingOutputSchema,
  type DescribeMatchmakingOutput,
} from "./models/describe-matchmaking-output.js";
export {
  describeMatchmakingRuleSetsInputSchema,
  type DescribeMatchmakingRuleSetsInput,
} from "./models/describe-matchmaking-rule-sets-input.js";
export {
  describeMatchmakingRuleSetsOutputSchema,
  type DescribeMatchmakingRuleSetsOutput,
} from "./models/describe-matchmaking-rule-sets-output.js";
export {
  describePlayerSessionsInputSchema,
  type DescribePlayerSessionsInput,
} from "./models/describe-player-sessions-input.js";
export {
  describePlayerSessionsOutputSchema,
  type DescribePlayerSessionsOutput,
} from "./models/describe-player-sessions-output.js";
export {
  describeRuntimeConfigurationInputSchema,
  type DescribeRuntimeConfigurationInput,
} from "./models/describe-runtime-configuration-input.js";
export {
  describeRuntimeConfigurationOutputSchema,
  type DescribeRuntimeConfigurationOutput,
} from "./models/describe-runtime-configuration-output.js";
export {
  describeScalingPoliciesInputSchema,
  type DescribeScalingPoliciesInput,
} from "./models/describe-scaling-policies-input.js";
export {
  describeScalingPoliciesOutputSchema,
  type DescribeScalingPoliciesOutput,
} from "./models/describe-scaling-policies-output.js";
export { describeScriptInputSchema, type DescribeScriptInput } from "./models/describe-script-input.js";
export { describeScriptOutputSchema, type DescribeScriptOutput } from "./models/describe-script-output.js";
export {
  describeVpcPeeringAuthorizationsOutputSchema,
  type DescribeVpcPeeringAuthorizationsOutput,
} from "./models/describe-vpc-peering-authorizations-output.js";
export {
  describeVpcPeeringConnectionsInputSchema,
  type DescribeVpcPeeringConnectionsInput,
} from "./models/describe-vpc-peering-connections-input.js";
export {
  describeVpcPeeringConnectionsOutputSchema,
  type DescribeVpcPeeringConnectionsOutput,
} from "./models/describe-vpc-peering-connections-output.js";
export { desiredPlayerSessionSchema, type DesiredPlayerSession } from "./models/desired-player-session.js";
export {
  disassociateApplicationsOutputSchema,
  type DisassociateApplicationsOutput,
} from "./models/disassociate-applications-output.js";
export { displayConfigurationSchema, type DisplayConfiguration } from "./models/display-configuration.js";
export { ec2InstanceCountsSchema, type Ec2InstanceCounts } from "./models/ec2-instance-counts.js";
export { ec2InstanceLimitSchema, type Ec2InstanceLimit } from "./models/ec2-instance-limit.js";
export { Ec2InstanceType, ec2InstanceTypeSchema } from "./models/ec2-instance-type.js";
export {
  Ec2InstanceTypeDescribeEc2InstanceLimitsInput,
  ec2InstanceTypeDescribeEc2InstanceLimitsInputSchema,
} from "./models/ec2-instance-type-describe-ec2-instance-limits-input.js";
export {
  Ec2InstanceTypeEc2InstanceLimit,
  ec2InstanceTypeEc2InstanceLimitSchema,
} from "./models/ec2-instance-type-ec2-instance-limit.js";
export { eventSchema, type Event } from "./models/event.js";
export { EventCode, eventCodeSchema } from "./models/event-code.js";
export { exportFilesMetadataSchema, type ExportFilesMetadata } from "./models/export-files-metadata.js";
export {
  exportFilesMetadataAmazonGameLiftStreamurlsApiSchema,
  type ExportFilesMetadataAmazonGameLiftStreamurlsApi,
} from "./models/export-files-metadata-amazon-game-lift-streamurls-api.js";
export { ExportFilesStatus, exportFilesStatusSchema } from "./models/export-files-status.js";
export { Filter, filterSchema } from "./models/filter.js";
export { filterConfigurationSchema, type FilterConfiguration } from "./models/filter-configuration.js";
export { fleetAttributesSchema, type FleetAttributes } from "./models/fleet-attributes.js";
export { fleetCapacitySchema, type FleetCapacity } from "./models/fleet-capacity.js";
export { fleetDeploymentSchema, type FleetDeployment } from "./models/fleet-deployment.js";
export { FleetType, fleetTypeSchema } from "./models/fleet-type.js";
export {
  FleetTypeFleetAttributes,
  fleetTypeFleetAttributesSchema,
} from "./models/fleet-type-fleet-attributes.js";
export { fleetUtilizationSchema, type FleetUtilization } from "./models/fleet-utilization.js";
export { FlexMatchMode, flexMatchModeSchema } from "./models/flex-match-mode.js";
export { gamePropertySchema, type GameProperty } from "./models/game-property.js";
export { gameServerSchema, type GameServer } from "./models/game-server.js";
export {
  gameServerContainerDefinitionSchema,
  type GameServerContainerDefinition,
} from "./models/game-server-container-definition.js";
export {
  gameServerContainerDefinitionInputSchema,
  type GameServerContainerDefinitionInput,
} from "./models/game-server-container-definition-input.js";
export {
  gameServerContainerGroupCountsSchema,
  type GameServerContainerGroupCounts,
} from "./models/game-server-container-group-counts.js";
export { gameServerGroupSchema, type GameServerGroup } from "./models/game-server-group.js";
export {
  gameServerGroupAutoScalingPolicySchema,
  type GameServerGroupAutoScalingPolicy,
} from "./models/game-server-group-auto-scaling-policy.js";
export { gameServerInstanceSchema, type GameServerInstance } from "./models/game-server-instance.js";
export {
  GameServerIpProtocolSupported,
  gameServerIpProtocolSupportedSchema,
} from "./models/game-server-ip-protocol-supported.js";
export {
  GameServerProtectionPolicy,
  gameServerProtectionPolicySchema,
} from "./models/game-server-protection-policy.js";
export {
  GameServerProtectionPolicyGameServerGroup,
  gameServerProtectionPolicyGameServerGroupSchema,
} from "./models/game-server-protection-policy-game-server-group.js";
export { gameSessionSchema, type GameSession } from "./models/game-session.js";
export {
  gameSessionConnectionInfoSchema,
  type GameSessionConnectionInfo,
} from "./models/game-session-connection-info.js";
export {
  gameSessionCreationLimitPolicySchema,
  type GameSessionCreationLimitPolicy,
} from "./models/game-session-creation-limit-policy.js";
export { gameSessionDetailSchema, type GameSessionDetail } from "./models/game-session-detail.js";
export {
  gameSessionFullExceptionSchema,
  type GameSessionFullException,
} from "./models/game-session-full-exception.js";
export {
  gameSessionFullExceptionErrorSchema,
  type GameSessionFullExceptionError,
} from "./models/game-session-full-exception-error.js";
export { gameSessionPlacementSchema, type GameSessionPlacement } from "./models/game-session-placement.js";
export { gameSessionQueueSchema, type GameSessionQueue } from "./models/game-session-queue.js";
export {
  gameSessionQueueDestinationSchema,
  type GameSessionQueueDestination,
} from "./models/game-session-queue-destination.js";
export {
  gameSessionQueueLogConfigurationSchema,
  type GameSessionQueueLogConfiguration,
} from "./models/game-session-queue-log-configuration.js";
export {
  gameliftstreamsConflictExceptionSchema,
  type GameliftstreamsConflictException,
} from "./models/gameliftstreams-conflict-exception.js";
export {
  gameliftstreamsConflictExceptionErrorSchema,
  type GameliftstreamsConflictExceptionError,
} from "./models/gameliftstreams-conflict-exception-error.js";
export {
  gameliftstreamsListTagsForResourceResponseSchema,
  type GameliftstreamsListTagsForResourceResponse,
} from "./models/gameliftstreams-list-tags-for-resource-response.js";
export {
  gameliftstreamsLocationConfigurationSchema,
  type GameliftstreamsLocationConfiguration,
} from "./models/gameliftstreams-location-configuration.js";
export {
  gameliftstreamsLocationStateSchema,
  type GameliftstreamsLocationState,
} from "./models/gameliftstreams-location-state.js";
export { getApplicationOutputSchema, type GetApplicationOutput } from "./models/get-application-output.js";
export {
  getComputeAccessInputSchema,
  type GetComputeAccessInput,
} from "./models/get-compute-access-input.js";
export {
  getComputeAccessOutputSchema,
  type GetComputeAccessOutput,
} from "./models/get-compute-access-output.js";
export {
  getComputeAuthTokenInputSchema,
  type GetComputeAuthTokenInput,
} from "./models/get-compute-auth-token-input.js";
export {
  getComputeAuthTokenOutputSchema,
  type GetComputeAuthTokenOutput,
} from "./models/get-compute-auth-token-output.js";
export {
  getGameSessionLogUrlInputSchema,
  type GetGameSessionLogUrlInput,
} from "./models/get-game-session-log-url-input.js";
export {
  getGameSessionLogUrlOutputSchema,
  type GetGameSessionLogUrlOutput,
} from "./models/get-game-session-log-url-output.js";
export {
  getInstanceAccessInputSchema,
  type GetInstanceAccessInput,
} from "./models/get-instance-access-input.js";
export {
  getInstanceAccessOutputSchema,
  type GetInstanceAccessOutput,
} from "./models/get-instance-access-output.js";
export {
  getPlayerConnectionDetailsInputSchema,
  type GetPlayerConnectionDetailsInput,
} from "./models/get-player-connection-details-input.js";
export {
  getPlayerConnectionDetailsOutputSchema,
  type GetPlayerConnectionDetailsOutput,
} from "./models/get-player-connection-details-output.js";
export { getStreamGroupOutputSchema, type GetStreamGroupOutput } from "./models/get-stream-group-output.js";
export {
  getStreamSessionOutputSchema,
  type GetStreamSessionOutput,
} from "./models/get-stream-session-output.js";
export { getStreamUrlOutputSchema, type GetStreamUrlOutput } from "./models/get-stream-url-output.js";
export { HealthCheck, healthCheckSchema } from "./models/health-check.js";
export { ImpairmentStrategy, impairmentStrategySchema } from "./models/impairment-strategy.js";
export { Include, includeSchema } from "./models/include.js";
export { instanceSchema, type Instance } from "./models/instance.js";
export { instanceAccessSchema, type InstanceAccess } from "./models/instance-access.js";
export { instanceCredentialsSchema, type InstanceCredentials } from "./models/instance-credentials.js";
export { instanceDefinitionSchema, type InstanceDefinition } from "./models/instance-definition.js";
export {
  InstanceRoleCredentialsProvider,
  instanceRoleCredentialsProviderSchema,
} from "./models/instance-role-credentials-provider.js";
export {
  InstanceRoleCredentialsProviderFleetAttributes,
  instanceRoleCredentialsProviderFleetAttributesSchema,
} from "./models/instance-role-credentials-provider-fleet-attributes.js";
export { InstanceStatus, instanceStatusSchema } from "./models/instance-status.js";
export {
  InstanceStatusGameServerInstance,
  instanceStatusGameServerInstanceSchema,
} from "./models/instance-status-game-server-instance.js";
export { InstanceType, instanceTypeSchema } from "./models/instance-type.js";
export {
  InstanceTypeFleetCapacity,
  instanceTypeFleetCapacitySchema,
} from "./models/instance-type-fleet-capacity.js";
export {
  InstanceTypeInstanceDefinition,
  instanceTypeInstanceDefinitionSchema,
} from "./models/instance-type-instance-definition.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "./models/internal-service-exception.js";
export {
  internalServiceExceptionErrorSchema,
  type InternalServiceExceptionError,
} from "./models/internal-service-exception-error.js";
export {
  invalidFleetStatusExceptionSchema,
  type InvalidFleetStatusException,
} from "./models/invalid-fleet-status-exception.js";
export {
  invalidFleetStatusExceptionErrorSchema,
  type InvalidFleetStatusExceptionError,
} from "./models/invalid-fleet-status-exception-error.js";
export {
  invalidGameSessionStatusExceptionSchema,
  type InvalidGameSessionStatusException,
} from "./models/invalid-game-session-status-exception.js";
export {
  invalidGameSessionStatusExceptionErrorSchema,
  type InvalidGameSessionStatusExceptionError,
} from "./models/invalid-game-session-status-exception-error.js";
export {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "./models/invalid-request-exception.js";
export {
  invalidRequestExceptionErrorSchema,
  type InvalidRequestExceptionError,
} from "./models/invalid-request-exception-error.js";
export { ipPermissionSchema, type IpPermission } from "./models/ip-permission.js";
export {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./models/launch-template-specification.js";
export { linuxCapabilitiesSchema, type LinuxCapabilities } from "./models/linux-capabilities.js";
export { listAliasesInputSchema, type ListAliasesInput } from "./models/list-aliases-input.js";
export { listAliasesOutputSchema, type ListAliasesOutput } from "./models/list-aliases-output.js";
export {
  listApplicationShaderCachesOutputSchema,
  type ListApplicationShaderCachesOutput,
} from "./models/list-application-shader-caches-output.js";
export {
  listApplicationsOutputSchema,
  type ListApplicationsOutput,
} from "./models/list-applications-output.js";
export { listBuildsInputSchema, type ListBuildsInput } from "./models/list-builds-input.js";
export { listBuildsOutputSchema, type ListBuildsOutput } from "./models/list-builds-output.js";
export { listComputeInputSchema, type ListComputeInput } from "./models/list-compute-input.js";
export { listComputeOutputSchema, type ListComputeOutput } from "./models/list-compute-output.js";
export {
  listContainerFleetsInputSchema,
  type ListContainerFleetsInput,
} from "./models/list-container-fleets-input.js";
export {
  listContainerFleetsOutputSchema,
  type ListContainerFleetsOutput,
} from "./models/list-container-fleets-output.js";
export {
  listContainerGroupDefinitionVersionsInputSchema,
  type ListContainerGroupDefinitionVersionsInput,
} from "./models/list-container-group-definition-versions-input.js";
export {
  listContainerGroupDefinitionVersionsOutputSchema,
  type ListContainerGroupDefinitionVersionsOutput,
} from "./models/list-container-group-definition-versions-output.js";
export {
  listContainerGroupDefinitionsInputSchema,
  type ListContainerGroupDefinitionsInput,
} from "./models/list-container-group-definitions-input.js";
export {
  listContainerGroupDefinitionsOutputSchema,
  type ListContainerGroupDefinitionsOutput,
} from "./models/list-container-group-definitions-output.js";
export {
  listFleetDeploymentsInputSchema,
  type ListFleetDeploymentsInput,
} from "./models/list-fleet-deployments-input.js";
export {
  listFleetDeploymentsOutputSchema,
  type ListFleetDeploymentsOutput,
} from "./models/list-fleet-deployments-output.js";
export { listFleetsInputSchema, type ListFleetsInput } from "./models/list-fleets-input.js";
export { listFleetsOutputSchema, type ListFleetsOutput } from "./models/list-fleets-output.js";
export {
  listGameServerGroupsInputSchema,
  type ListGameServerGroupsInput,
} from "./models/list-game-server-groups-input.js";
export {
  listGameServerGroupsOutputSchema,
  type ListGameServerGroupsOutput,
} from "./models/list-game-server-groups-output.js";
export { listGameServersInputSchema, type ListGameServersInput } from "./models/list-game-servers-input.js";
export {
  listGameServersOutputSchema,
  type ListGameServersOutput,
} from "./models/list-game-servers-output.js";
export { listLocationsInputSchema, type ListLocationsInput } from "./models/list-locations-input.js";
export { listLocationsOutputSchema, type ListLocationsOutput } from "./models/list-locations-output.js";
export { listScriptsInputSchema, type ListScriptsInput } from "./models/list-scripts-input.js";
export { listScriptsOutputSchema, type ListScriptsOutput } from "./models/list-scripts-output.js";
export {
  listStreamGroupsOutputSchema,
  type ListStreamGroupsOutput,
} from "./models/list-stream-groups-output.js";
export {
  listStreamSessionsByAccountOutputSchema,
  type ListStreamSessionsByAccountOutput,
} from "./models/list-stream-sessions-by-account-output.js";
export {
  listStreamSessionsOutputSchema,
  type ListStreamSessionsOutput,
} from "./models/list-stream-sessions-output.js";
export { listStreamUrlsOutputSchema, type ListStreamUrlsOutput } from "./models/list-stream-urls-output.js";
export {
  listTagsForResourceRequestSchema,
  type ListTagsForResourceRequest,
} from "./models/list-tags-for-resource-request.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { locationAttributesSchema, type LocationAttributes } from "./models/location-attributes.js";
export { locationConfigurationSchema, type LocationConfiguration } from "./models/location-configuration.js";
export { locationModelSchema, type LocationModel } from "./models/location-model.js";
export { locationStateSchema, type LocationState } from "./models/location-state.js";
export { locationalDeploymentSchema, type LocationalDeployment } from "./models/locational-deployment.js";
export { logConfigurationSchema, type LogConfiguration } from "./models/log-configuration.js";
export {
  logDeliveryDestinationSchema,
  type LogDeliveryDestination,
} from "./models/log-delivery-destination.js";
export { LogDestination, logDestinationSchema } from "./models/log-destination.js";
export {
  LogDestinationAmazonGameLiftContainerFleetApi,
  logDestinationAmazonGameLiftContainerFleetApiSchema,
} from "./models/log-destination-amazon-game-lift-container-fleet-api.js";
export {
  managedCapacityConfigurationSchema,
  type ManagedCapacityConfiguration,
} from "./models/managed-capacity-configuration.js";
export { matchedPlayerSessionSchema, type MatchedPlayerSession } from "./models/matched-player-session.js";
export {
  matchmakingConfigurationSchema,
  type MatchmakingConfiguration,
} from "./models/matchmaking-configuration.js";
export { matchmakingRuleSetSchema, type MatchmakingRuleSet } from "./models/matchmaking-rule-set.js";
export { matchmakingTicketSchema, type MatchmakingTicket } from "./models/matchmaking-ticket.js";
export { MetricName, metricNameSchema } from "./models/metric-name.js";
export {
  NewGameSessionProtectionPolicy,
  newGameSessionProtectionPolicySchema,
} from "./models/new-game-session-protection-policy.js";
export {
  NewGameSessionProtectionPolicyAmazonGameLiftContainerFleetApi,
  newGameSessionProtectionPolicyAmazonGameLiftContainerFleetApiSchema,
} from "./models/new-game-session-protection-policy-amazon-game-lift-container-fleet-api.js";
export {
  NewGameSessionProtectionPolicyCreateContainerFleetInput,
  newGameSessionProtectionPolicyCreateContainerFleetInputSchema,
} from "./models/new-game-session-protection-policy-create-container-fleet-input.js";
export {
  NewGameSessionProtectionPolicyFleetAttributes,
  newGameSessionProtectionPolicyFleetAttributesSchema,
} from "./models/new-game-session-protection-policy-fleet-attributes.js";
export {
  NewGameSessionProtectionPolicyUpdateContainerFleetInput,
  newGameSessionProtectionPolicyUpdateContainerFleetInputSchema,
} from "./models/new-game-session-protection-policy-update-container-fleet-input.js";
export {
  NewGameSessionProtectionPolicyUpdateFleetAttributesInput,
  newGameSessionProtectionPolicyUpdateFleetAttributesInputSchema,
} from "./models/new-game-session-protection-policy-update-fleet-attributes-input.js";
export { OperatingSystem, operatingSystemSchema } from "./models/operating-system.js";
export {
  OperatingSystemAmazonGameLiftContainerGroupDefinitionApi,
  operatingSystemAmazonGameLiftContainerGroupDefinitionApiSchema,
} from "./models/operating-system-amazon-game-lift-container-group-definition-api.js";
export { OperatingSystemCompute, operatingSystemComputeSchema } from "./models/operating-system-compute.js";
export {
  OperatingSystemCreateBuildInput,
  operatingSystemCreateBuildInputSchema,
} from "./models/operating-system-create-build-input.js";
export {
  OperatingSystemFleetAttributes,
  operatingSystemFleetAttributesSchema,
} from "./models/operating-system-fleet-attributes.js";
export {
  OperatingSystemInstance,
  operatingSystemInstanceSchema,
} from "./models/operating-system-instance.js";
export {
  OperatingSystemInstanceAccess,
  operatingSystemInstanceAccessSchema,
} from "./models/operating-system-instance-access.js";
export {
  OperatingSystemUpdateContainerGroupDefinitionInput,
  operatingSystemUpdateContainerGroupDefinitionInputSchema,
} from "./models/operating-system-update-container-group-definition-input.js";
export {
  performanceStatsConfigurationSchema,
  type PerformanceStatsConfiguration,
} from "./models/performance-stats-configuration.js";
export { pingBeaconSchema, type PingBeacon } from "./models/ping-beacon.js";
export { placedPlayerSessionSchema, type PlacedPlayerSession } from "./models/placed-player-session.js";
export {
  PlacementFallbackStrategy,
  placementFallbackStrategySchema,
} from "./models/placement-fallback-strategy.js";
export { playerSchema, type Player } from "./models/player.js";
export {
  playerConnectionDetailSchema,
  type PlayerConnectionDetail,
} from "./models/player-connection-detail.js";
export {
  playerConnectionEndpointSchema,
  type PlayerConnectionEndpoint,
} from "./models/player-connection-endpoint.js";
export {
  playerGatewayConfigurationSchema,
  type PlayerGatewayConfiguration,
} from "./models/player-gateway-configuration.js";
export { PlayerGatewayMode, playerGatewayModeSchema } from "./models/player-gateway-mode.js";
export {
  PlayerGatewayModeAmazonGameLiftContainerFleetApi,
  playerGatewayModeAmazonGameLiftContainerFleetApiSchema,
} from "./models/player-gateway-mode-amazon-game-lift-container-fleet-api.js";
export {
  PlayerGatewayModeCreateContainerFleetInput,
  playerGatewayModeCreateContainerFleetInputSchema,
} from "./models/player-gateway-mode-create-container-fleet-input.js";
export {
  PlayerGatewayModeFleetAttributes,
  playerGatewayModeFleetAttributesSchema,
} from "./models/player-gateway-mode-fleet-attributes.js";
export { PlayerGatewayStatus, playerGatewayStatusSchema } from "./models/player-gateway-status.js";
export {
  PlayerGatewayStatusAmazonGameLiftContainerFleetApi,
  playerGatewayStatusAmazonGameLiftContainerFleetApiSchema,
} from "./models/player-gateway-status-amazon-game-lift-container-fleet-api.js";
export {
  PlayerGatewayStatusGameSession,
  playerGatewayStatusGameSessionSchema,
} from "./models/player-gateway-status-game-session.js";
export {
  PlayerGatewayStatusGameSessionConnectionInfo,
  playerGatewayStatusGameSessionConnectionInfoSchema,
} from "./models/player-gateway-status-game-session-connection-info.js";
export {
  PlayerGatewayStatusGameSessionPlacement,
  playerGatewayStatusGameSessionPlacementSchema,
} from "./models/player-gateway-status-game-session-placement.js";
export { playerLatencySchema, type PlayerLatency } from "./models/player-latency.js";
export { playerLatencyPolicySchema, type PlayerLatencyPolicy } from "./models/player-latency-policy.js";
export { playerSessionSchema, type PlayerSession } from "./models/player-session.js";
export {
  PlayerSessionCreationPolicy,
  playerSessionCreationPolicySchema,
} from "./models/player-session-creation-policy.js";
export {
  PlayerSessionCreationPolicyUpdateGameSessionInput,
  playerSessionCreationPolicyUpdateGameSessionInputSchema,
} from "./models/player-session-creation-policy-update-game-session-input.js";
export { PolicyType, policyTypeSchema } from "./models/policy-type.js";
export { priorityConfigurationSchema, type PriorityConfiguration } from "./models/priority-configuration.js";
export {
  priorityConfigurationOverrideSchema,
  type PriorityConfigurationOverride,
} from "./models/priority-configuration-override.js";
export { PriorityOrder, priorityOrderSchema } from "./models/priority-order.js";
export { ProtectionPolicy, protectionPolicySchema } from "./models/protection-policy.js";
export {
  ProtectionPolicyUpdateGameSessionInput,
  protectionPolicyUpdateGameSessionInputSchema,
} from "./models/protection-policy-update-game-session-input.js";
export { ProtectionStrategy, protectionStrategySchema } from "./models/protection-strategy.js";
export { Protocol, protocolSchema } from "./models/protocol.js";
export {
  ProtocolAmazonGameLiftContainerGroupDefinitionApi,
  protocolAmazonGameLiftContainerGroupDefinitionApiSchema,
} from "./models/protocol-amazon-game-lift-container-group-definition-api.js";
export {
  ProtocolAmazonGameLiftStreamsessionsApi,
  protocolAmazonGameLiftStreamsessionsApiSchema,
} from "./models/protocol-amazon-game-lift-streamsessions-api.js";
export {
  ProtocolAmazonGameLiftStreamurlsApi,
  protocolAmazonGameLiftStreamurlsApiSchema,
} from "./models/protocol-amazon-game-lift-streamurls-api.js";
export {
  ProtocolContainerPortMapping,
  protocolContainerPortMappingSchema,
} from "./models/protocol-container-port-mapping.js";
export {
  ProtocolStreamSessionSummary,
  protocolStreamSessionSummarySchema,
} from "./models/protocol-stream-session-summary.js";
export {
  putScalingPolicyInputSchema,
  type PutScalingPolicyInput,
} from "./models/put-scaling-policy-input.js";
export {
  putScalingPolicyOutputSchema,
  type PutScalingPolicyOutput,
} from "./models/put-scaling-policy-output.js";
export { registerComputeInputSchema, type RegisterComputeInput } from "./models/register-compute-input.js";
export { registerComputeOutputSchema, type RegisterComputeOutput } from "./models/register-compute-output.js";
export {
  registerGameServerInputSchema,
  type RegisterGameServerInput,
} from "./models/register-game-server-input.js";
export {
  registerGameServerOutputSchema,
  type RegisterGameServerOutput,
} from "./models/register-game-server-output.js";
export { RemoveAttribute, removeAttributeSchema } from "./models/remove-attribute.js";
export {
  RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi,
  removeAttributeAmazonGameLiftContainerGroupDefinitionApiSchema,
} from "./models/remove-attribute-amazon-game-lift-container-group-definition-api.js";
export { replicationStatusSchema, type ReplicationStatus } from "./models/replication-status.js";
export {
  requestUploadCredentialsInputSchema,
  type RequestUploadCredentialsInput,
} from "./models/request-upload-credentials-input.js";
export {
  requestUploadCredentialsOutputSchema,
  type RequestUploadCredentialsOutput,
} from "./models/request-upload-credentials-output.js";
export { resolutionSchema, type Resolution } from "./models/resolution.js";
export { resolveAliasInputSchema, type ResolveAliasInput } from "./models/resolve-alias-input.js";
export { resolveAliasOutputSchema, type ResolveAliasOutput } from "./models/resolve-alias-output.js";
export {
  resourceCreationLimitPolicySchema,
  type ResourceCreationLimitPolicy,
} from "./models/resource-creation-limit-policy.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { ResumeAction, resumeActionSchema } from "./models/resume-action.js";
export {
  resumeGameServerGroupInputSchema,
  type ResumeGameServerGroupInput,
} from "./models/resume-game-server-group-input.js";
export {
  resumeGameServerGroupOutputSchema,
  type ResumeGameServerGroupOutput,
} from "./models/resume-game-server-group-output.js";
export { RevocationMode, revocationModeSchema } from "./models/revocation-mode.js";
export { routingStrategySchema, type RoutingStrategy } from "./models/routing-strategy.js";
export { RoutingStrategyType, routingStrategyTypeSchema } from "./models/routing-strategy-type.js";
export { runtimeConfigurationSchema, type RuntimeConfiguration } from "./models/runtime-configuration.js";
export { runtimeEnvironmentSchema, type RuntimeEnvironment } from "./models/runtime-environment.js";
export { s3LocationSchema, type S3Location } from "./models/s3-location.js";
export { ScalingAdjustmentType, scalingAdjustmentTypeSchema } from "./models/scaling-adjustment-type.js";
export {
  ScalingAdjustmentTypePutScalingPolicyInput,
  scalingAdjustmentTypePutScalingPolicyInputSchema,
} from "./models/scaling-adjustment-type-put-scaling-policy-input.js";
export { scalingPolicySchema, type ScalingPolicy } from "./models/scaling-policy.js";
export { scriptSchema, type Script } from "./models/script.js";
export {
  searchGameSessionsInputSchema,
  type SearchGameSessionsInput,
} from "./models/search-game-sessions-input.js";
export {
  searchGameSessionsOutputSchema,
  type SearchGameSessionsOutput,
} from "./models/search-game-sessions-output.js";
export { serverProcessSchema, type ServerProcess } from "./models/server-process.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { shaderCacheSummarySchema, type ShaderCacheSummary } from "./models/shader-cache-summary.js";
export { SortOrder, sortOrderSchema } from "./models/sort-order.js";
export {
  startFleetActionsInputSchema,
  type StartFleetActionsInput,
} from "./models/start-fleet-actions-input.js";
export {
  startFleetActionsOutputSchema,
  type StartFleetActionsOutput,
} from "./models/start-fleet-actions-output.js";
export {
  startGameSessionPlacementInputSchema,
  type StartGameSessionPlacementInput,
} from "./models/start-game-session-placement-input.js";
export {
  startGameSessionPlacementOutputSchema,
  type StartGameSessionPlacementOutput,
} from "./models/start-game-session-placement-output.js";
export {
  startMatchBackfillInputSchema,
  type StartMatchBackfillInput,
} from "./models/start-match-backfill-input.js";
export {
  startMatchBackfillOutputSchema,
  type StartMatchBackfillOutput,
} from "./models/start-match-backfill-output.js";
export { startMatchmakingInputSchema, type StartMatchmakingInput } from "./models/start-matchmaking-input.js";
export {
  startMatchmakingOutputSchema,
  type StartMatchmakingOutput,
} from "./models/start-matchmaking-output.js";
export {
  startStreamSessionOutputSchema,
  type StartStreamSessionOutput,
} from "./models/start-stream-session-output.js";
export { Status, statusSchema } from "./models/status.js";
export { StatusFilter, statusFilterSchema } from "./models/status-filter.js";
export { StatusReason, statusReasonSchema } from "./models/status-reason.js";
export {
  StatusReasonAmazonGameLiftApplicationsApi,
  statusReasonAmazonGameLiftApplicationsApiSchema,
} from "./models/status-reason-amazon-game-lift-applications-api.js";
export {
  StatusReasonAmazonGameLiftStreamgroupsApi,
  statusReasonAmazonGameLiftStreamgroupsApiSchema,
} from "./models/status-reason-amazon-game-lift-streamgroups-api.js";
export {
  StatusReasonAmazonGameLiftStreamsessionsApi,
  statusReasonAmazonGameLiftStreamsessionsApiSchema,
} from "./models/status-reason-amazon-game-lift-streamsessions-api.js";
export {
  StatusReasonAmazonGameLiftStreamurlsApi,
  statusReasonAmazonGameLiftStreamurlsApiSchema,
} from "./models/status-reason-amazon-game-lift-streamurls-api.js";
export {
  StatusReasonStreamSessionSummary,
  statusReasonStreamSessionSummarySchema,
} from "./models/status-reason-stream-session-summary.js";
export { StatusActivating, statusActivatingSchema } from "./models/status-activating.js";
export { StatusActive, statusActiveSchema } from "./models/status-active.js";
export {
  StatusAmazonGameLiftApplicationsApi,
  statusAmazonGameLiftApplicationsApiSchema,
} from "./models/status-amazon-game-lift-applications-api.js";
export {
  StatusAmazonGameLiftContainerFleetApi,
  statusAmazonGameLiftContainerFleetApiSchema,
} from "./models/status-amazon-game-lift-container-fleet-api.js";
export {
  StatusAmazonGameLiftContainerGroupDefinitionApi,
  statusAmazonGameLiftContainerGroupDefinitionApiSchema,
} from "./models/status-amazon-game-lift-container-group-definition-api.js";
export {
  StatusAmazonGameLiftOperationsApi,
  statusAmazonGameLiftOperationsApiSchema,
} from "./models/status-amazon-game-lift-operations-api.js";
export {
  StatusAmazonGameLiftStreamsessionsApi,
  statusAmazonGameLiftStreamsessionsApiSchema,
} from "./models/status-amazon-game-lift-streamsessions-api.js";
export {
  StatusAmazonGameLiftStreamurlsApi,
  statusAmazonGameLiftStreamurlsApiSchema,
} from "./models/status-amazon-game-lift-streamurls-api.js";
export {
  StatusContainerFleetLocationAttributes,
  statusContainerFleetLocationAttributesSchema,
} from "./models/status-container-fleet-location-attributes.js";
export {
  StatusContainerGroupDefinition,
  statusContainerGroupDefinitionSchema,
} from "./models/status-container-group-definition.js";
export {
  StatusExportFilesMetadata,
  statusExportFilesMetadataSchema,
} from "./models/status-export-files-metadata.js";
export { StatusFleetAttributes, statusFleetAttributesSchema } from "./models/status-fleet-attributes.js";
export { StatusGameServerGroup, statusGameServerGroupSchema } from "./models/status-game-server-group.js";
export { StatusGameSession, statusGameSessionSchema } from "./models/status-game-session.js";
export {
  StatusGameSessionPlacement,
  statusGameSessionPlacementSchema,
} from "./models/status-game-session-placement.js";
export { StatusInstance, statusInstanceSchema } from "./models/status-instance.js";
export { StatusListBuildsInput, statusListBuildsInputSchema } from "./models/status-list-builds-input.js";
export { StatusListStreamUrls, statusListStreamUrlsSchema } from "./models/status-list-stream-urls.js";
export { StatusLocationState, statusLocationStateSchema } from "./models/status-location-state.js";
export {
  StatusMatchmakingTicket,
  statusMatchmakingTicketSchema,
} from "./models/status-matchmaking-ticket.js";
export { StatusPlayerSession, statusPlayerSessionSchema } from "./models/status-player-session.js";
export {
  StatusReplicationStatus,
  statusReplicationStatusSchema,
} from "./models/status-replication-status.js";
export { StatusScalingPolicy, statusScalingPolicySchema } from "./models/status-scaling-policy.js";
export {
  StatusShaderCacheSummary,
  statusShaderCacheSummarySchema,
} from "./models/status-shader-cache-summary.js";
export {
  StatusStreamSessionSummary,
  statusStreamSessionSummarySchema,
} from "./models/status-stream-session-summary.js";
export { StatusUpdatinglocations, statusUpdatinglocationsSchema } from "./models/status-updatinglocations.js";
export { StatusVariantLtvzng, statusVariantLtvzngSchema } from "./models/status-variant-ltvzng.js";
export {
  stopFleetActionsInputSchema,
  type StopFleetActionsInput,
} from "./models/stop-fleet-actions-input.js";
export {
  stopFleetActionsOutputSchema,
  type StopFleetActionsOutput,
} from "./models/stop-fleet-actions-output.js";
export {
  stopGameSessionPlacementInputSchema,
  type StopGameSessionPlacementInput,
} from "./models/stop-game-session-placement-input.js";
export {
  stopGameSessionPlacementOutputSchema,
  type StopGameSessionPlacementOutput,
} from "./models/stop-game-session-placement-output.js";
export { stopMatchmakingInputSchema, type StopMatchmakingInput } from "./models/stop-matchmaking-input.js";
export { StoppedAction, stoppedActionSchema } from "./models/stopped-action.js";
export { StreamClass, streamClassSchema } from "./models/stream-class.js";
export {
  StreamClassStreamgroupsRequest,
  streamClassStreamgroupsRequestSchema,
} from "./models/stream-class-streamgroups-request.js";
export { streamGroupSummarySchema, type StreamGroupSummary } from "./models/stream-group-summary.js";
export {
  streamSessionAccessNotReadyExceptionSchema,
  type StreamSessionAccessNotReadyException,
} from "./models/stream-session-access-not-ready-exception.js";
export {
  streamSessionAccessNotReadyExceptionErrorSchema,
  type StreamSessionAccessNotReadyExceptionError,
} from "./models/stream-session-access-not-ready-exception-error.js";
export { streamSessionSummarySchema, type StreamSessionSummary } from "./models/stream-session-summary.js";
export {
  streamSessionSummaryAmazonGameLiftStreamurlsApiSchema,
  type StreamSessionSummaryAmazonGameLiftStreamurlsApi,
} from "./models/stream-session-summary-amazon-game-lift-streamurls-api.js";
export { streamUrlSummarySchema, type StreamUrlSummary } from "./models/stream-url-summary.js";
export {
  streamgroupsAssociationsRequestSchema,
  type StreamgroupsAssociationsRequest,
} from "./models/streamgroups-associations-request.js";
export {
  streamgroupsDisassociationsRequestSchema,
  type StreamgroupsDisassociationsRequest,
} from "./models/streamgroups-disassociations-request.js";
export {
  streamgroupsLocationsRequestSchema,
  type StreamgroupsLocationsRequest,
} from "./models/streamgroups-locations-request.js";
export { streamgroupsRequestSchema, type StreamgroupsRequest } from "./models/streamgroups-request.js";
export {
  streamgroupsRequestUpdateStreamGroupSchema,
  type StreamgroupsRequestUpdateStreamGroup,
} from "./models/streamgroups-request-update-stream-group.js";
export {
  streamgroupsStreamsessionsConnectionsRequestSchema,
  type StreamgroupsStreamsessionsConnectionsRequest,
} from "./models/streamgroups-streamsessions-connections-request.js";
export {
  streamgroupsStreamsessionsExportfilesRequestSchema,
  type StreamgroupsStreamsessionsExportfilesRequest,
} from "./models/streamgroups-streamsessions-exportfiles-request.js";
export {
  streamgroupsStreamsessionsRequestSchema,
  type StreamgroupsStreamsessionsRequest,
} from "./models/streamgroups-streamsessions-request.js";
export {
  streamgroupsStreamurlsRequestSchema,
  type StreamgroupsStreamurlsRequest,
} from "./models/streamgroups-streamurls-request.js";
export {
  streamgroupsStreamurlsRevokeRequestSchema,
  type StreamgroupsStreamurlsRevokeRequest,
} from "./models/streamgroups-streamurls-revoke-request.js";
export {
  supportContainerDefinitionSchema,
  type SupportContainerDefinition,
} from "./models/support-container-definition.js";
export {
  supportContainerDefinitionInputSchema,
  type SupportContainerDefinitionInput,
} from "./models/support-container-definition-input.js";
export { SuspendAction, suspendActionSchema } from "./models/suspend-action.js";
export {
  suspendGameServerGroupInputSchema,
  type SuspendGameServerGroupInput,
} from "./models/suspend-game-server-group-input.js";
export {
  suspendGameServerGroupOutputSchema,
  type SuspendGameServerGroupOutput,
} from "./models/suspend-game-server-group-output.js";
export { SuspendedAction, suspendedActionSchema } from "./models/suspended-action.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagResourceRequestSchema, type TagResourceRequest } from "./models/tag-resource-request.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export { targetConfigurationSchema, type TargetConfiguration } from "./models/target-configuration.js";
export {
  targetTrackingConfigurationSchema,
  type TargetTrackingConfiguration,
} from "./models/target-tracking-configuration.js";
export {
  terminateGameSessionInputSchema,
  type TerminateGameSessionInput,
} from "./models/terminate-game-session-input.js";
export {
  terminateGameSessionOutputSchema,
  type TerminateGameSessionOutput,
} from "./models/terminate-game-session-output.js";
export { TerminationMode, terminationModeSchema } from "./models/termination-mode.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { Type, typeSchema } from "./models/type.js";
export {
  TypeAmazonGameLiftApplicationsApi,
  typeAmazonGameLiftApplicationsApiSchema,
} from "./models/type-amazon-game-lift-applications-api.js";
export { TypeCompute, typeComputeSchema } from "./models/type-compute.js";
export { TypeInstance, typeInstanceSchema } from "./models/type-instance.js";
export { udpEndpointSchema, type UdpEndpoint } from "./models/udp-endpoint.js";
export { untagResourceRequestSchema, type UntagResourceRequest } from "./models/untag-resource-request.js";
export { updateAliasInputSchema, type UpdateAliasInput } from "./models/update-alias-input.js";
export { updateAliasOutputSchema, type UpdateAliasOutput } from "./models/update-alias-output.js";
export {
  updateApplicationOutputSchema,
  type UpdateApplicationOutput,
} from "./models/update-application-output.js";
export { updateBuildInputSchema, type UpdateBuildInput } from "./models/update-build-input.js";
export { updateBuildOutputSchema, type UpdateBuildOutput } from "./models/update-build-output.js";
export {
  updateContainerFleetInputSchema,
  type UpdateContainerFleetInput,
} from "./models/update-container-fleet-input.js";
export {
  updateContainerFleetOutputSchema,
  type UpdateContainerFleetOutput,
} from "./models/update-container-fleet-output.js";
export {
  updateContainerGroupDefinitionInputSchema,
  type UpdateContainerGroupDefinitionInput,
} from "./models/update-container-group-definition-input.js";
export {
  updateContainerGroupDefinitionOutputSchema,
  type UpdateContainerGroupDefinitionOutput,
} from "./models/update-container-group-definition-output.js";
export {
  updateFleetAttributesInputSchema,
  type UpdateFleetAttributesInput,
} from "./models/update-fleet-attributes-input.js";
export {
  updateFleetAttributesOutputSchema,
  type UpdateFleetAttributesOutput,
} from "./models/update-fleet-attributes-output.js";
export {
  updateFleetCapacityInputSchema,
  type UpdateFleetCapacityInput,
} from "./models/update-fleet-capacity-input.js";
export {
  updateFleetCapacityOutputSchema,
  type UpdateFleetCapacityOutput,
} from "./models/update-fleet-capacity-output.js";
export {
  updateFleetPortSettingsInputSchema,
  type UpdateFleetPortSettingsInput,
} from "./models/update-fleet-port-settings-input.js";
export {
  updateFleetPortSettingsOutputSchema,
  type UpdateFleetPortSettingsOutput,
} from "./models/update-fleet-port-settings-output.js";
export {
  updateGameServerGroupInputSchema,
  type UpdateGameServerGroupInput,
} from "./models/update-game-server-group-input.js";
export {
  updateGameServerGroupOutputSchema,
  type UpdateGameServerGroupOutput,
} from "./models/update-game-server-group-output.js";
export {
  updateGameServerInputSchema,
  type UpdateGameServerInput,
} from "./models/update-game-server-input.js";
export {
  updateGameServerOutputSchema,
  type UpdateGameServerOutput,
} from "./models/update-game-server-output.js";
export {
  updateGameSessionInputSchema,
  type UpdateGameSessionInput,
} from "./models/update-game-session-input.js";
export {
  updateGameSessionOutputSchema,
  type UpdateGameSessionOutput,
} from "./models/update-game-session-output.js";
export {
  updateGameSessionQueueInputSchema,
  type UpdateGameSessionQueueInput,
} from "./models/update-game-session-queue-input.js";
export {
  updateGameSessionQueueOutputSchema,
  type UpdateGameSessionQueueOutput,
} from "./models/update-game-session-queue-output.js";
export {
  updateMatchmakingConfigurationInputSchema,
  type UpdateMatchmakingConfigurationInput,
} from "./models/update-matchmaking-configuration-input.js";
export {
  updateMatchmakingConfigurationOutputSchema,
  type UpdateMatchmakingConfigurationOutput,
} from "./models/update-matchmaking-configuration-output.js";
export {
  updateRuntimeConfigurationInputSchema,
  type UpdateRuntimeConfigurationInput,
} from "./models/update-runtime-configuration-input.js";
export {
  updateRuntimeConfigurationOutputSchema,
  type UpdateRuntimeConfigurationOutput,
} from "./models/update-runtime-configuration-output.js";
export { updateScriptInputSchema, type UpdateScriptInput } from "./models/update-script-input.js";
export { updateScriptOutputSchema, type UpdateScriptOutput } from "./models/update-script-output.js";
export { UpdateStatus, updateStatusSchema } from "./models/update-status.js";
export {
  UpdateStatusDescribeFleetPortSettingsOutput,
  updateStatusDescribeFleetPortSettingsOutputSchema,
} from "./models/update-status-describe-fleet-port-settings-output.js";
export {
  UpdateStatusScalingPolicy,
  updateStatusScalingPolicySchema,
} from "./models/update-status-scaling-policy.js";
export {
  updateStreamGroupOutputSchema,
  type UpdateStreamGroupOutput,
} from "./models/update-stream-group-output.js";
export { UtilizationStatus, utilizationStatusSchema } from "./models/utilization-status.js";
export {
  UtilizationStatusUpdateGameServerInput,
  utilizationStatusUpdateGameServerInputSchema,
} from "./models/utilization-status-update-game-server-input.js";
export {
  validateMatchmakingRuleSetInputSchema,
  type ValidateMatchmakingRuleSetInput,
} from "./models/validate-matchmaking-rule-set-input.js";
export {
  validateMatchmakingRuleSetOutputSchema,
  type ValidateMatchmakingRuleSetOutput,
} from "./models/validate-matchmaking-rule-set-output.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export {
  vpcPeeringAuthorizationSchema,
  type VpcPeeringAuthorization,
} from "./models/vpc-peering-authorization.js";
export { vpcPeeringConnectionSchema, type VpcPeeringConnection } from "./models/vpc-peering-connection.js";
export {
  vpcPeeringConnectionStatusSchema,
  type VpcPeeringConnectionStatus,
} from "./models/vpc-peering-connection-status.js";
export {
  vpcTransitConfigurationSchema,
  type VpcTransitConfiguration,
} from "./models/vpc-transit-configuration.js";
export {
  vpcTransitConfigurationResponseSchema,
  type VpcTransitConfigurationResponse,
} from "./models/vpc-transit-configuration-response.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAmazonGameLiftContainerFleetApi,
  xAmzTargetAmazonGameLiftContainerFleetApiSchema,
} from "./models/xamz-target-amazon-game-lift-container-fleet-api.js";
export {
  XAmzTargetAmazonGameLiftContainerGroupDefinitionApi,
  xAmzTargetAmazonGameLiftContainerGroupDefinitionApiSchema,
} from "./models/xamz-target-amazon-game-lift-container-group-definition-api.js";
export {
  XAmzTargetClaimGameServer,
  xAmzTargetClaimGameServerSchema,
} from "./models/xamz-target-claim-game-server.js";
export { XAmzTargetCreateAlias, xAmzTargetCreateAliasSchema } from "./models/xamz-target-create-alias.js";
export { XAmzTargetCreateBuild, xAmzTargetCreateBuildSchema } from "./models/xamz-target-create-build.js";
export { XAmzTargetCreateFleet, xAmzTargetCreateFleetSchema } from "./models/xamz-target-create-fleet.js";
export {
  XAmzTargetCreateFleetLocations,
  xAmzTargetCreateFleetLocationsSchema,
} from "./models/xamz-target-create-fleet-locations.js";
export {
  XAmzTargetCreateGameServerGroup,
  xAmzTargetCreateGameServerGroupSchema,
} from "./models/xamz-target-create-game-server-group.js";
export {
  XAmzTargetCreateGameSession,
  xAmzTargetCreateGameSessionSchema,
} from "./models/xamz-target-create-game-session.js";
export {
  XAmzTargetCreateGameSessionQueue,
  xAmzTargetCreateGameSessionQueueSchema,
} from "./models/xamz-target-create-game-session-queue.js";
export {
  XAmzTargetCreateLocation,
  xAmzTargetCreateLocationSchema,
} from "./models/xamz-target-create-location.js";
export {
  XAmzTargetCreateMatchmakingConfiguration,
  xAmzTargetCreateMatchmakingConfigurationSchema,
} from "./models/xamz-target-create-matchmaking-configuration.js";
export {
  XAmzTargetCreateMatchmakingRuleSet,
  xAmzTargetCreateMatchmakingRuleSetSchema,
} from "./models/xamz-target-create-matchmaking-rule-set.js";
export {
  XAmzTargetCreatePlayerSession,
  xAmzTargetCreatePlayerSessionSchema,
} from "./models/xamz-target-create-player-session.js";
export {
  XAmzTargetCreatePlayerSessions,
  xAmzTargetCreatePlayerSessionsSchema,
} from "./models/xamz-target-create-player-sessions.js";
export { XAmzTargetCreateScript, xAmzTargetCreateScriptSchema } from "./models/xamz-target-create-script.js";
export {
  XAmzTargetCreateVpcPeeringAuthorization,
  xAmzTargetCreateVpcPeeringAuthorizationSchema,
} from "./models/xamz-target-create-vpc-peering-authorization.js";
export {
  XAmzTargetCreateVpcPeeringConnection,
  xAmzTargetCreateVpcPeeringConnectionSchema,
} from "./models/xamz-target-create-vpc-peering-connection.js";
export { XAmzTargetDeleteAlias, xAmzTargetDeleteAliasSchema } from "./models/xamz-target-delete-alias.js";
export { XAmzTargetDeleteBuild, xAmzTargetDeleteBuildSchema } from "./models/xamz-target-delete-build.js";
export {
  XAmzTargetDeleteContainerFleet,
  xAmzTargetDeleteContainerFleetSchema,
} from "./models/xamz-target-delete-container-fleet.js";
export {
  XAmzTargetDeleteContainerGroupDefinition,
  xAmzTargetDeleteContainerGroupDefinitionSchema,
} from "./models/xamz-target-delete-container-group-definition.js";
export { XAmzTargetDeleteFleet, xAmzTargetDeleteFleetSchema } from "./models/xamz-target-delete-fleet.js";
export {
  XAmzTargetDeleteFleetLocations,
  xAmzTargetDeleteFleetLocationsSchema,
} from "./models/xamz-target-delete-fleet-locations.js";
export {
  XAmzTargetDeleteGameServerGroup,
  xAmzTargetDeleteGameServerGroupSchema,
} from "./models/xamz-target-delete-game-server-group.js";
export {
  XAmzTargetDeleteGameSessionQueue,
  xAmzTargetDeleteGameSessionQueueSchema,
} from "./models/xamz-target-delete-game-session-queue.js";
export {
  XAmzTargetDeleteLocation,
  xAmzTargetDeleteLocationSchema,
} from "./models/xamz-target-delete-location.js";
export {
  XAmzTargetDeleteMatchmakingConfiguration,
  xAmzTargetDeleteMatchmakingConfigurationSchema,
} from "./models/xamz-target-delete-matchmaking-configuration.js";
export {
  XAmzTargetDeleteMatchmakingRuleSet,
  xAmzTargetDeleteMatchmakingRuleSetSchema,
} from "./models/xamz-target-delete-matchmaking-rule-set.js";
export {
  XAmzTargetDeleteScalingPolicy,
  xAmzTargetDeleteScalingPolicySchema,
} from "./models/xamz-target-delete-scaling-policy.js";
export { XAmzTargetDeleteScript, xAmzTargetDeleteScriptSchema } from "./models/xamz-target-delete-script.js";
export {
  XAmzTargetDeleteVpcPeeringAuthorization,
  xAmzTargetDeleteVpcPeeringAuthorizationSchema,
} from "./models/xamz-target-delete-vpc-peering-authorization.js";
export {
  XAmzTargetDeleteVpcPeeringConnection,
  xAmzTargetDeleteVpcPeeringConnectionSchema,
} from "./models/xamz-target-delete-vpc-peering-connection.js";
export {
  XAmzTargetDeregisterCompute,
  xAmzTargetDeregisterComputeSchema,
} from "./models/xamz-target-deregister-compute.js";
export {
  XAmzTargetDeregisterGameServer,
  xAmzTargetDeregisterGameServerSchema,
} from "./models/xamz-target-deregister-game-server.js";
export {
  XAmzTargetDescribeAlias,
  xAmzTargetDescribeAliasSchema,
} from "./models/xamz-target-describe-alias.js";
export {
  XAmzTargetDescribeBuild,
  xAmzTargetDescribeBuildSchema,
} from "./models/xamz-target-describe-build.js";
export {
  XAmzTargetDescribeCompute,
  xAmzTargetDescribeComputeSchema,
} from "./models/xamz-target-describe-compute.js";
export {
  XAmzTargetDescribeContainerFleet,
  xAmzTargetDescribeContainerFleetSchema,
} from "./models/xamz-target-describe-container-fleet.js";
export {
  XAmzTargetDescribeContainerGroupDefinition,
  xAmzTargetDescribeContainerGroupDefinitionSchema,
} from "./models/xamz-target-describe-container-group-definition.js";
export {
  XAmzTargetDescribeContainerGroupPortMappings,
  xAmzTargetDescribeContainerGroupPortMappingsSchema,
} from "./models/xamz-target-describe-container-group-port-mappings.js";
export {
  XAmzTargetDescribeEc2InstanceLimits,
  xAmzTargetDescribeEc2InstanceLimitsSchema,
} from "./models/xamz-target-describe-ec2-instance-limits.js";
export {
  XAmzTargetDescribeFleetAttributes,
  xAmzTargetDescribeFleetAttributesSchema,
} from "./models/xamz-target-describe-fleet-attributes.js";
export {
  XAmzTargetDescribeFleetCapacity,
  xAmzTargetDescribeFleetCapacitySchema,
} from "./models/xamz-target-describe-fleet-capacity.js";
export {
  XAmzTargetDescribeFleetDeployment,
  xAmzTargetDescribeFleetDeploymentSchema,
} from "./models/xamz-target-describe-fleet-deployment.js";
export {
  XAmzTargetDescribeFleetEvents,
  xAmzTargetDescribeFleetEventsSchema,
} from "./models/xamz-target-describe-fleet-events.js";
export {
  XAmzTargetDescribeFleetLocationAttributes,
  xAmzTargetDescribeFleetLocationAttributesSchema,
} from "./models/xamz-target-describe-fleet-location-attributes.js";
export {
  XAmzTargetDescribeFleetLocationCapacity,
  xAmzTargetDescribeFleetLocationCapacitySchema,
} from "./models/xamz-target-describe-fleet-location-capacity.js";
export {
  XAmzTargetDescribeFleetLocationUtilization,
  xAmzTargetDescribeFleetLocationUtilizationSchema,
} from "./models/xamz-target-describe-fleet-location-utilization.js";
export {
  XAmzTargetDescribeFleetPortSettings,
  xAmzTargetDescribeFleetPortSettingsSchema,
} from "./models/xamz-target-describe-fleet-port-settings.js";
export {
  XAmzTargetDescribeFleetUtilization,
  xAmzTargetDescribeFleetUtilizationSchema,
} from "./models/xamz-target-describe-fleet-utilization.js";
export {
  XAmzTargetDescribeGameServer,
  xAmzTargetDescribeGameServerSchema,
} from "./models/xamz-target-describe-game-server.js";
export {
  XAmzTargetDescribeGameServerGroup,
  xAmzTargetDescribeGameServerGroupSchema,
} from "./models/xamz-target-describe-game-server-group.js";
export {
  XAmzTargetDescribeGameServerInstances,
  xAmzTargetDescribeGameServerInstancesSchema,
} from "./models/xamz-target-describe-game-server-instances.js";
export {
  XAmzTargetDescribeGameSessionDetails,
  xAmzTargetDescribeGameSessionDetailsSchema,
} from "./models/xamz-target-describe-game-session-details.js";
export {
  XAmzTargetDescribeGameSessionPlacement,
  xAmzTargetDescribeGameSessionPlacementSchema,
} from "./models/xamz-target-describe-game-session-placement.js";
export {
  XAmzTargetDescribeGameSessionQueues,
  xAmzTargetDescribeGameSessionQueuesSchema,
} from "./models/xamz-target-describe-game-session-queues.js";
export {
  XAmzTargetDescribeGameSessions,
  xAmzTargetDescribeGameSessionsSchema,
} from "./models/xamz-target-describe-game-sessions.js";
export {
  XAmzTargetDescribeInstances,
  xAmzTargetDescribeInstancesSchema,
} from "./models/xamz-target-describe-instances.js";
export {
  XAmzTargetDescribeMatchmaking,
  xAmzTargetDescribeMatchmakingSchema,
} from "./models/xamz-target-describe-matchmaking.js";
export {
  XAmzTargetDescribeMatchmakingConfigurations,
  xAmzTargetDescribeMatchmakingConfigurationsSchema,
} from "./models/xamz-target-describe-matchmaking-configurations.js";
export {
  XAmzTargetDescribeMatchmakingRuleSets,
  xAmzTargetDescribeMatchmakingRuleSetsSchema,
} from "./models/xamz-target-describe-matchmaking-rule-sets.js";
export {
  XAmzTargetDescribePlayerSessions,
  xAmzTargetDescribePlayerSessionsSchema,
} from "./models/xamz-target-describe-player-sessions.js";
export {
  XAmzTargetDescribeRuntimeConfiguration,
  xAmzTargetDescribeRuntimeConfigurationSchema,
} from "./models/xamz-target-describe-runtime-configuration.js";
export {
  XAmzTargetDescribeScalingPolicies,
  xAmzTargetDescribeScalingPoliciesSchema,
} from "./models/xamz-target-describe-scaling-policies.js";
export {
  XAmzTargetDescribeScript,
  xAmzTargetDescribeScriptSchema,
} from "./models/xamz-target-describe-script.js";
export {
  XAmzTargetDescribeVpcPeeringAuthorizations,
  xAmzTargetDescribeVpcPeeringAuthorizationsSchema,
} from "./models/xamz-target-describe-vpc-peering-authorizations.js";
export {
  XAmzTargetDescribeVpcPeeringConnections,
  xAmzTargetDescribeVpcPeeringConnectionsSchema,
} from "./models/xamz-target-describe-vpc-peering-connections.js";
export {
  XAmzTargetGetComputeAccess,
  xAmzTargetGetComputeAccessSchema,
} from "./models/xamz-target-get-compute-access.js";
export {
  XAmzTargetGetComputeAuthToken,
  xAmzTargetGetComputeAuthTokenSchema,
} from "./models/xamz-target-get-compute-auth-token.js";
export {
  XAmzTargetGetGameSessionLogUrl,
  xAmzTargetGetGameSessionLogUrlSchema,
} from "./models/xamz-target-get-game-session-log-url.js";
export {
  XAmzTargetGetInstanceAccess,
  xAmzTargetGetInstanceAccessSchema,
} from "./models/xamz-target-get-instance-access.js";
export {
  XAmzTargetGetPlayerConnectionDetails,
  xAmzTargetGetPlayerConnectionDetailsSchema,
} from "./models/xamz-target-get-player-connection-details.js";
export { XAmzTargetListAliases, xAmzTargetListAliasesSchema } from "./models/xamz-target-list-aliases.js";
export { XAmzTargetListBuilds, xAmzTargetListBuildsSchema } from "./models/xamz-target-list-builds.js";
export { XAmzTargetListCompute, xAmzTargetListComputeSchema } from "./models/xamz-target-list-compute.js";
export {
  XAmzTargetListContainerFleets,
  xAmzTargetListContainerFleetsSchema,
} from "./models/xamz-target-list-container-fleets.js";
export {
  XAmzTargetListContainerGroupDefinitionVersions,
  xAmzTargetListContainerGroupDefinitionVersionsSchema,
} from "./models/xamz-target-list-container-group-definition-versions.js";
export {
  XAmzTargetListContainerGroupDefinitions,
  xAmzTargetListContainerGroupDefinitionsSchema,
} from "./models/xamz-target-list-container-group-definitions.js";
export {
  XAmzTargetListFleetDeployments,
  xAmzTargetListFleetDeploymentsSchema,
} from "./models/xamz-target-list-fleet-deployments.js";
export { XAmzTargetListFleets, xAmzTargetListFleetsSchema } from "./models/xamz-target-list-fleets.js";
export {
  XAmzTargetListGameServerGroups,
  xAmzTargetListGameServerGroupsSchema,
} from "./models/xamz-target-list-game-server-groups.js";
export {
  XAmzTargetListGameServers,
  xAmzTargetListGameServersSchema,
} from "./models/xamz-target-list-game-servers.js";
export {
  XAmzTargetListLocations,
  xAmzTargetListLocationsSchema,
} from "./models/xamz-target-list-locations.js";
export { XAmzTargetListScripts, xAmzTargetListScriptsSchema } from "./models/xamz-target-list-scripts.js";
export {
  XAmzTargetListTagsForResource,
  xAmzTargetListTagsForResourceSchema,
} from "./models/xamz-target-list-tags-for-resource.js";
export {
  XAmzTargetPutScalingPolicy,
  xAmzTargetPutScalingPolicySchema,
} from "./models/xamz-target-put-scaling-policy.js";
export {
  XAmzTargetRegisterCompute,
  xAmzTargetRegisterComputeSchema,
} from "./models/xamz-target-register-compute.js";
export {
  XAmzTargetRegisterGameServer,
  xAmzTargetRegisterGameServerSchema,
} from "./models/xamz-target-register-game-server.js";
export {
  XAmzTargetRequestUploadCredentials,
  xAmzTargetRequestUploadCredentialsSchema,
} from "./models/xamz-target-request-upload-credentials.js";
export { XAmzTargetResolveAlias, xAmzTargetResolveAliasSchema } from "./models/xamz-target-resolve-alias.js";
export {
  XAmzTargetResumeGameServerGroup,
  xAmzTargetResumeGameServerGroupSchema,
} from "./models/xamz-target-resume-game-server-group.js";
export {
  XAmzTargetSearchGameSessions,
  xAmzTargetSearchGameSessionsSchema,
} from "./models/xamz-target-search-game-sessions.js";
export {
  XAmzTargetStartFleetActions,
  xAmzTargetStartFleetActionsSchema,
} from "./models/xamz-target-start-fleet-actions.js";
export {
  XAmzTargetStartGameSessionPlacement,
  xAmzTargetStartGameSessionPlacementSchema,
} from "./models/xamz-target-start-game-session-placement.js";
export {
  XAmzTargetStartMatchBackfill,
  xAmzTargetStartMatchBackfillSchema,
} from "./models/xamz-target-start-match-backfill.js";
export {
  XAmzTargetStartMatchmaking,
  xAmzTargetStartMatchmakingSchema,
} from "./models/xamz-target-start-matchmaking.js";
export {
  XAmzTargetStopFleetActions,
  xAmzTargetStopFleetActionsSchema,
} from "./models/xamz-target-stop-fleet-actions.js";
export {
  XAmzTargetStopGameSessionPlacement,
  xAmzTargetStopGameSessionPlacementSchema,
} from "./models/xamz-target-stop-game-session-placement.js";
export {
  XAmzTargetStopMatchmaking,
  xAmzTargetStopMatchmakingSchema,
} from "./models/xamz-target-stop-matchmaking.js";
export {
  XAmzTargetSuspendGameServerGroup,
  xAmzTargetSuspendGameServerGroupSchema,
} from "./models/xamz-target-suspend-game-server-group.js";
export { XAmzTargetTagResource, xAmzTargetTagResourceSchema } from "./models/xamz-target-tag-resource.js";
export {
  XAmzTargetTerminateGameSession,
  xAmzTargetTerminateGameSessionSchema,
} from "./models/xamz-target-terminate-game-session.js";
export {
  XAmzTargetUntagResource,
  xAmzTargetUntagResourceSchema,
} from "./models/xamz-target-untag-resource.js";
export { XAmzTargetUpdateAlias, xAmzTargetUpdateAliasSchema } from "./models/xamz-target-update-alias.js";
export { XAmzTargetUpdateBuild, xAmzTargetUpdateBuildSchema } from "./models/xamz-target-update-build.js";
export {
  XAmzTargetUpdateContainerFleet,
  xAmzTargetUpdateContainerFleetSchema,
} from "./models/xamz-target-update-container-fleet.js";
export {
  XAmzTargetUpdateContainerGroupDefinition,
  xAmzTargetUpdateContainerGroupDefinitionSchema,
} from "./models/xamz-target-update-container-group-definition.js";
export {
  XAmzTargetUpdateFleetAttributes,
  xAmzTargetUpdateFleetAttributesSchema,
} from "./models/xamz-target-update-fleet-attributes.js";
export {
  XAmzTargetUpdateFleetCapacity,
  xAmzTargetUpdateFleetCapacitySchema,
} from "./models/xamz-target-update-fleet-capacity.js";
export {
  XAmzTargetUpdateFleetPortSettings,
  xAmzTargetUpdateFleetPortSettingsSchema,
} from "./models/xamz-target-update-fleet-port-settings.js";
export {
  XAmzTargetUpdateGameServer,
  xAmzTargetUpdateGameServerSchema,
} from "./models/xamz-target-update-game-server.js";
export {
  XAmzTargetUpdateGameServerGroup,
  xAmzTargetUpdateGameServerGroupSchema,
} from "./models/xamz-target-update-game-server-group.js";
export {
  XAmzTargetUpdateGameSession,
  xAmzTargetUpdateGameSessionSchema,
} from "./models/xamz-target-update-game-session.js";
export {
  XAmzTargetUpdateGameSessionQueue,
  xAmzTargetUpdateGameSessionQueueSchema,
} from "./models/xamz-target-update-game-session-queue.js";
export {
  XAmzTargetUpdateMatchmakingConfiguration,
  xAmzTargetUpdateMatchmakingConfigurationSchema,
} from "./models/xamz-target-update-matchmaking-configuration.js";
export {
  XAmzTargetUpdateRuntimeConfiguration,
  xAmzTargetUpdateRuntimeConfigurationSchema,
} from "./models/xamz-target-update-runtime-configuration.js";
export { XAmzTargetUpdateScript, xAmzTargetUpdateScriptSchema } from "./models/xamz-target-update-script.js";
export {
  XAmzTargetValidateMatchmakingRuleSet,
  xAmzTargetValidateMatchmakingRuleSetSchema,
} from "./models/xamz-target-validate-matchmaking-rule-set.js";
export { ZeroCapacityStrategy, zeroCapacityStrategySchema } from "./models/zero-capacity-strategy.js";

export {
  CoreError as AmazonGameliftError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
