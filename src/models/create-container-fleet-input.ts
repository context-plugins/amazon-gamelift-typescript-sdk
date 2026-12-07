import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingTypeCreateContainerFleetInputSchema,
  type BillingTypeCreateContainerFleetInput,
} from "./billing-type-create-container-fleet-input.js";
import { connectionPortRangeSchema, type ConnectionPortRange } from "./connection-port-range.js";
import {
  gameSessionCreationLimitPolicySchema,
  type GameSessionCreationLimitPolicy,
} from "./game-session-creation-limit-policy.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import { locationConfigurationSchema, type LocationConfiguration } from "./location-configuration.js";
import { logConfigurationSchema, type LogConfiguration } from "./log-configuration.js";
import {
  newGameSessionProtectionPolicyCreateContainerFleetInputSchema,
  type NewGameSessionProtectionPolicyCreateContainerFleetInput,
} from "./new-game-session-protection-policy-create-container-fleet-input.js";
import {
  playerGatewayModeCreateContainerFleetInputSchema,
  type PlayerGatewayModeCreateContainerFleetInput,
} from "./player-gateway-mode-create-container-fleet-input.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateContainerFleetInput = {
  /**
   * The unique identifier for an Identity and Access Management (IAM) role with permissions to run
   * your containers on resources that are managed by Amazon GameLift Servers. Use an IAM service
   * role with the GameLiftContainerFleetPolicy managed policy attached. For more information, see
   * Set up an IAM service role. You can't change this fleet property after the fleet is created.
   * IAM role ARN values use the following pattern: arn:aws:iam::[Amazon Web Services
   * account]:role/[role name].
   */
  fleetRoleArn: string;
  /** A meaningful description of the container fleet. */
  description?: string;
  /**
   * A container group definition resource that describes how to deploy containers with your game
   * server build and support software onto each fleet instance. You can specify the container group
   * definition's name to use the latest version. Alternatively, provide an ARN value with a
   * specific version number. Create a container group definition by calling
   * CreateContainerGroupDefinition. This operation creates a ContainerGroupDefinition resource.
   */
  gameServerContainerGroupDefinitionName?: string;
  /**
   * The name of a container group definition resource that describes a set of auxiliary software. A
   * fleet instance has one process for executables in this container group. A per-instance
   * container group is optional. You can update the fleet to add or remove a per-instance container
   * group at any time. You can specify the container group definition's name to use the latest
   * version. Alternatively, provide an ARN value with a specific version number. Create a container
   * group definition by calling
   * https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateContainerGroupDefinition.html.
   * This ope
   */
  perInstanceContainerGroupDefinitionName?: string;
  instanceConnectionPortRange?: ConnectionPortRange;
  /**
   * The IP address ranges and port settings that allow inbound traffic to access game server
   * processes and other processes on this fleet. As a best practice, when remotely accessing a
   * fleet instance, we recommend opening ports only when you need them and closing them when you're
   * finished. By default, Amazon GameLift Servers calculates an optimal port range based on your
   * fleet configuration. To use the calculated range, don't set this parameter. The values are:
   * Protocol: UDP Port range: 4192 to a number calculated based on your fleet configuration. Amazon
   * GameLift Servers uses the following formula
   */
  instanceInboundPermissions?: IpPermission[];
  /**
   * The number of times to replicate the game server container group on each fleet instance. By
   * default, Amazon GameLift Servers calculates the maximum number of game server container groups
   * that can fit on each instance. This calculation is based on the CPU and memory resources of the
   * fleet's instance type. To use the calculated maximum, don't set this parameter. If you set this
   * number manually, Amazon GameLift Servers uses your value as long as it's less than the
   * calculated maximum.
   */
  gameServerContainerGroupsPerInstance?: number;
  /**
   * The Amazon EC2 instance type to use for all instances in the fleet. For multi-location fleets,
   * the instance type must be available in the home region and all remote locations. Instance type
   * determines the computing resources and processing power that's available to host your game
   * servers. This includes CPU, memory, storage, and networking capacity. By default, Amazon
   * GameLift Servers uses the c5.large instance type. If this instance type does not have
   * sufficient resources for your container groups, you can choose a different instance type that
   * better fits your needs. See Amazon Elastic Compute
   */
  instanceType?: string;
  /**
   * Indicates whether to use On-Demand or Spot instances for this fleet. Learn more about when to
   * use On-Demand versus Spot Instances. This fleet property can't be changed after the fleet is
   * created. By default, this property is set to ON_DEMAND. You can't update this fleet property
   * later.
   */
  billingType?: BillingTypeCreateContainerFleetInput;
  /**
   * A set of locations to deploy container fleet instances to. You can add any Amazon Web Services
   * Region or Local Zone that's supported by Amazon GameLift Servers. Provide a list of one or more
   * Amazon Web Services Region codes, such as us-west-2, or Local Zone names. Also include the
   * fleet's home Region, which is the Amazon Web Services Region where the fleet is created. For a
   * list of supported Regions and Local Zones, see Amazon GameLift Servers service locations for
   * managed hosting.
   */
  locations?: LocationConfiguration[];
  /**
   * The name of an Amazon Web Services CloudWatch metric group to add this fleet to. You can use a
   * metric group to aggregate metrics for multiple fleets. You can specify an existing metric group
   * name or use a new name to create a new metric group. Each fleet can have only one metric group,
   * but you can change this value at any time.
   */
  metricGroups?: string[];
  /**
   * Determines whether Amazon GameLift Servers can shut down game sessions on the fleet that are
   * actively running and hosting players. Amazon GameLift Servers might prompt an instance shutdown
   * when scaling down fleet capacity or when retiring unhealthy instances. You can also set game
   * session protection for individual game sessions using UpdateGameSession. NoProtection -- Game
   * sessions can be shut down during active gameplay. FullProtection -- Game sessions in ACTIVE
   * status can't be shut down. By default, this property is set to NoProtection.
   */
  newGameSessionProtectionPolicy?: NewGameSessionProtectionPolicyCreateContainerFleetInput;
  gameSessionCreationLimitPolicy?: GameSessionCreationLimitPolicy;
  logConfiguration?: LogConfiguration;
  /**
   * A list of labels to assign to the new fleet resource. Tags are developer-defined key-value
   * pairs. Tagging Amazon Web Services resources is useful for resource management, access
   * management and cost allocation. For more information, see Tagging Amazon Web Services Resources
   * in the Amazon Web Services General Reference.
   */
  tags?: Tag[];
  /**
   * Configures player gateway for your fleet. Player gateway provides benefits such as DDoS
   * protection by rate limiting and validating traffic before it reaches game servers, hiding game
   * server IP addresses from players, and providing updated endpoints when relay endpoints become
   * unhealthy. How it works: When enabled, game clients connect to relay endpoints instead of to
   * your game servers. Player gateway validates player gateway tokens and routes traffic to the
   * appropriate game server. Your game backend calls GetPlayerConnectionDetails to retrieve relay
   * endpoints and player gateway tokens for your
   */
  playerGatewayMode?: PlayerGatewayModeCreateContainerFleetInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContainerFleetInputSchema: Schema<CreateContainerFleetInput> =
  s.object<CreateContainerFleetInput>(
    {
      fleetRoleArn: s.string(),
      description: s.optional(s.string()),
      gameServerContainerGroupDefinitionName: s.optional(s.string()),
      perInstanceContainerGroupDefinitionName: s.optional(s.string()),
      instanceConnectionPortRange: s.optional(s.lazy(() => connectionPortRangeSchema)),
      instanceInboundPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      gameServerContainerGroupsPerInstance: s.optional(s.int()),
      instanceType: s.optional(s.string()),
      billingType: s.optional(s.lazy(() => billingTypeCreateContainerFleetInputSchema)),
      locations: s.optional(s.array(s.lazy(() => locationConfigurationSchema))),
      metricGroups: s.optional(s.array(s.string())),
      newGameSessionProtectionPolicy: s.optional(
        s.lazy(() => newGameSessionProtectionPolicyCreateContainerFleetInputSchema),
      ),
      gameSessionCreationLimitPolicy: s.optional(s.lazy(() => gameSessionCreationLimitPolicySchema)),
      logConfiguration: s.optional(s.lazy(() => logConfigurationSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      playerGatewayMode: s.optional(s.lazy(() => playerGatewayModeCreateContainerFleetInputSchema)),
      _keysMap: {
        fleetRoleArn: "FleetRoleArn",
        description: "Description",
        gameServerContainerGroupDefinitionName: "GameServerContainerGroupDefinitionName",
        perInstanceContainerGroupDefinitionName: "PerInstanceContainerGroupDefinitionName",
        instanceConnectionPortRange: "InstanceConnectionPortRange",
        instanceInboundPermissions: "InstanceInboundPermissions",
        gameServerContainerGroupsPerInstance: "GameServerContainerGroupsPerInstance",
        instanceType: "InstanceType",
        billingType: "BillingType",
        locations: "Locations",
        metricGroups: "MetricGroups",
        newGameSessionProtectionPolicy: "NewGameSessionProtectionPolicy",
        gameSessionCreationLimitPolicy: "GameSessionCreationLimitPolicy",
        logConfiguration: "LogConfiguration",
        tags: "Tags",
        playerGatewayMode: "PlayerGatewayMode",
      },
    },
    { additionalProperties: s.json() },
  );
