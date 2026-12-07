import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingTypeSchema, type BillingType } from "./billing-type.js";
import { connectionPortRangeSchema, type ConnectionPortRange } from "./connection-port-range.js";
import {
  containerFleetLocationAttributesSchema,
  type ContainerFleetLocationAttributes,
} from "./container-fleet-location-attributes.js";
import { deploymentDetailsSchema, type DeploymentDetails } from "./deployment-details.js";
import {
  gameSessionCreationLimitPolicySchema,
  type GameSessionCreationLimitPolicy,
} from "./game-session-creation-limit-policy.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";
import {
  newGameSessionProtectionPolicyAmazonGameLiftContainerFleetApiSchema,
  type NewGameSessionProtectionPolicyAmazonGameLiftContainerFleetApi,
} from "./new-game-session-protection-policy-amazon-game-lift-container-fleet-api.js";
import {
  playerGatewayModeAmazonGameLiftContainerFleetApiSchema,
  type PlayerGatewayModeAmazonGameLiftContainerFleetApi,
} from "./player-gateway-mode-amazon-game-lift-container-fleet-api.js";
import {
  statusAmazonGameLiftContainerFleetApiSchema,
  type StatusAmazonGameLiftContainerFleetApi,
} from "./status-amazon-game-lift-container-fleet-api.js";

export type ContainerFleet = {
  /** A unique identifier for the container fleet to retrieve. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912. In a GameLift fleet ARN,
   * the resource ID matches the FleetId value.
   */
  fleetArn?: string;
  /**
   * The unique identifier for an Identity and Access Management (IAM) role with permissions to run
   * your containers on resources that are managed by Amazon GameLift Servers. See Set up an IAM
   * service role. This fleet property can't be changed.
   */
  fleetRoleArn?: string;
  /**
   * The name of the fleet's game server container group definition, which describes how to deploy
   * containers with your game server build and support software onto each fleet instance.
   */
  gameServerContainerGroupDefinitionName?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to the fleet's game server container group. The
   * ARN value also identifies the specific container group definition version in use.
   */
  gameServerContainerGroupDefinitionArn?: string;
  /** The name of the fleet's per-instance container group definition. */
  perInstanceContainerGroupDefinitionName?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to the fleet's per-instance container group.
   * The ARN value also identifies the specific container group definition version in use.
   */
  perInstanceContainerGroupDefinitionArn?: string;
  instanceConnectionPortRange?: ConnectionPortRange;
  /**
   * The IP address ranges and port settings that allow inbound traffic to access game server
   * processes and other processes on this fleet.
   */
  instanceInboundPermissions?: IpPermission[];
  /** The number of times to replicate the game server container group on each fleet instance. */
  gameServerContainerGroupsPerInstance?: number;
  /**
   * The calculated maximum number of game server container groups that can be deployed on each
   * fleet instance. The calculation depends on the resource needs of the container group and the
   * CPU and memory resources of the fleet's instance type.
   */
  maximumGameServerContainerGroupsPerInstance?: number;
  /**
   * The Amazon EC2 instance type to use for all instances in the fleet. Instance type determines
   * the computing resources and processing power that's available to host your game servers. This
   * includes CPU, memory, storage, and networking capacity. You can't update this fleet property.
   */
  instanceType?: string;
  /**
   * Indicates whether the fleet uses On-Demand or Spot instances for this fleet. Learn more about
   * when to use On-Demand versus Spot Instances. You can't update this fleet property. By default,
   * this property is set to ON_DEMAND.
   */
  billingType?: BillingType;
  /** A meaningful description of the container fleet. */
  description?: string;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /**
   * The name of an Amazon Web Services CloudWatch metric group to add this fleet to. Metric groups
   * aggregate metrics for multiple fleets.
   */
  metricGroups?: string[];
  /**
   * Determines whether Amazon GameLift Servers can shut down game sessions on the fleet that are
   * actively running and hosting players. Amazon GameLift Servers might prompt an instance shutdown
   * when scaling down fleet capacity or when retiring unhealthy instances. You can also set game
   * session protection for individual game sessions using UpdateGameSession. NoProtection -- Game
   * sessions can be shut down during active gameplay. FullProtection -- Game sessions in ACTIVE
   * status can't be shut down.
   */
  newGameSessionProtectionPolicy?: NewGameSessionProtectionPolicyAmazonGameLiftContainerFleetApi;
  gameSessionCreationLimitPolicy?: GameSessionCreationLimitPolicy;
  /**
   * The current status of the container fleet. PENDING -- A new container fleet has been requested.
   * CREATING -- A new container fleet resource is being created. CREATED -- A new container fleet
   * resource has been created. No fleet instances have been deployed. ACTIVATING -- New container
   * fleet instances are being deployed. ACTIVE -- The container fleet has been deployed and is
   * ready to host game sessions. UPDATING -- The container fleet is being updated. A deployment is
   * in progress. EXPIRED -- The container fleet has been expired. The fleet is scaled down to zero
   * instances and cannot host new game
   */
  status?: StatusAmazonGameLiftContainerFleetApi;
  deploymentDetails?: DeploymentDetails;
  logConfiguration?: LogConfiguration;
  /**
   * Information about the container fleet's remote locations where fleet instances are deployed.
   */
  locationAttributes?: ContainerFleetLocationAttributes[];
  /**
   * Indicates whether player gateway is enabled for this container fleet. Player gateway provides
   * benefits such as DDoS protection with negligible impact to latency. If ENABLED or REQUIRED,
   * game clients can use player gateway to connect with the game server. If DISABLED, game clients
   * cannot use player gateway. Instead, they have to directly connect to the game server.
   */
  playerGatewayMode?: PlayerGatewayModeAmazonGameLiftContainerFleetApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerFleetSchema: Schema<ContainerFleet> = s.object<ContainerFleet>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    fleetRoleArn: s.optional(s.string()),
    gameServerContainerGroupDefinitionName: s.optional(s.string()),
    gameServerContainerGroupDefinitionArn: s.optional(s.string()),
    perInstanceContainerGroupDefinitionName: s.optional(s.string()),
    perInstanceContainerGroupDefinitionArn: s.optional(s.string()),
    instanceConnectionPortRange: s.optional(s.lazy(() => connectionPortRangeSchema)),
    instanceInboundPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
    gameServerContainerGroupsPerInstance: s.optional(s.int()),
    maximumGameServerContainerGroupsPerInstance: s.optional(s.int()),
    instanceType: s.optional(s.string()),
    billingType: s.optional(s.lazy(() => billingTypeSchema)),
    description: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    metricGroups: s.optional(s.array(s.string())),
    newGameSessionProtectionPolicy: s.optional(
      s.lazy(() => newGameSessionProtectionPolicyAmazonGameLiftContainerFleetApiSchema),
    ),
    gameSessionCreationLimitPolicy: s.optional(s.lazy(() => gameSessionCreationLimitPolicySchema)),
    status: s.optional(s.lazy(() => statusAmazonGameLiftContainerFleetApiSchema)),
    deploymentDetails: s.optional(s.lazy(() => deploymentDetailsSchema)),
    logConfiguration: s.optional(s.lazy(() => logConfigurationSchema)),
    locationAttributes: s.optional(s.array(s.lazy(() => containerFleetLocationAttributesSchema))),
    playerGatewayMode: s.optional(s.lazy(() => playerGatewayModeAmazonGameLiftContainerFleetApiSchema)),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      fleetRoleArn: "FleetRoleArn",
      gameServerContainerGroupDefinitionName: "GameServerContainerGroupDefinitionName",
      gameServerContainerGroupDefinitionArn: "GameServerContainerGroupDefinitionArn",
      perInstanceContainerGroupDefinitionName: "PerInstanceContainerGroupDefinitionName",
      perInstanceContainerGroupDefinitionArn: "PerInstanceContainerGroupDefinitionArn",
      instanceConnectionPortRange: "InstanceConnectionPortRange",
      instanceInboundPermissions: "InstanceInboundPermissions",
      gameServerContainerGroupsPerInstance: "GameServerContainerGroupsPerInstance",
      maximumGameServerContainerGroupsPerInstance: "MaximumGameServerContainerGroupsPerInstance",
      instanceType: "InstanceType",
      billingType: "BillingType",
      description: "Description",
      creationTime: "CreationTime",
      metricGroups: "MetricGroups",
      newGameSessionProtectionPolicy: "NewGameSessionProtectionPolicy",
      gameSessionCreationLimitPolicy: "GameSessionCreationLimitPolicy",
      status: "Status",
      deploymentDetails: "DeploymentDetails",
      logConfiguration: "LogConfiguration",
      locationAttributes: "LocationAttributes",
      playerGatewayMode: "PlayerGatewayMode",
    },
  },
  { additionalProperties: s.json() },
);
