import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anywhereConfigurationSchema, type AnywhereConfiguration } from "./anywhere-configuration.js";
import {
  certificateConfigurationSchema,
  type CertificateConfiguration,
} from "./certificate-configuration.js";
import { computeTypeSchema, type ComputeType } from "./compute-type.js";
import { ec2InstanceTypeSchema, type Ec2InstanceType } from "./ec2-instance-type.js";
import { fleetTypeSchema, type FleetType } from "./fleet-type.js";
import {
  instanceRoleCredentialsProviderSchema,
  type InstanceRoleCredentialsProvider,
} from "./instance-role-credentials-provider.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import { locationConfigurationSchema, type LocationConfiguration } from "./location-configuration.js";
import {
  newGameSessionProtectionPolicySchema,
  type NewGameSessionProtectionPolicy,
} from "./new-game-session-protection-policy.js";
import {
  playerGatewayConfigurationSchema,
  type PlayerGatewayConfiguration,
} from "./player-gateway-configuration.js";
import { playerGatewayModeSchema, type PlayerGatewayMode } from "./player-gateway-mode.js";
import {
  resourceCreationLimitPolicySchema,
  type ResourceCreationLimitPolicy,
} from "./resource-creation-limit-policy.js";
import { runtimeConfigurationSchema, type RuntimeConfiguration } from "./runtime-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateFleetInput = {
  /** A descriptive label that is associated with a fleet. Fleet names do not need to be unique. */
  name: string;
  /** A description for the fleet. */
  description?: string;
  /**
   * The unique identifier for a custom game server build to be deployed to a fleet with compute
   * type EC2. You can use either the build ID or ARN. The build must be uploaded to Amazon GameLift
   * Servers and in READY status. This fleet property can't be changed after the fleet is created.
   */
  buildId?: string;
  /**
   * The unique identifier for a Realtime configuration script to be deployed to a fleet with
   * compute type EC2. You can use either the script ID or ARN. Scripts must be uploaded to Amazon
   * GameLift Servers prior to creating the fleet. This fleet property can't be changed after the
   * fleet is created.
   */
  scriptId?: string;
  /**
   * This parameter is no longer used. Specify a server launch path using the RuntimeConfiguration
   * parameter. Requests that use this parameter instead continue to be valid.
   */
  serverLaunchPath?: string;
  /**
   * This parameter is no longer used. Specify server launch parameters using the
   * RuntimeConfiguration parameter. Requests that use this parameter instead continue to be valid.
   */
  serverLaunchParameters?: string;
  /**
   * This parameter is no longer used. To specify where Amazon GameLift Servers should store log
   * files once a server process shuts down, use the Amazon GameLift Servers server API
   * ProcessReady() and specify one or more directory paths in logParameters. For more information,
   * see Initialize the server process in the Amazon GameLift Servers Developer Guide.
   */
  logPaths?: string[];
  /**
   * The Amazon GameLift Servers-supported Amazon EC2 instance type to use with managed EC2 fleets.
   * Instance type determines the computing resources that will be used to host your game servers,
   * including CPU, memory, storage, and networking capacity. See Amazon Elastic Compute Cloud
   * Instance Types for detailed descriptions of Amazon EC2 instance types.
   */
  ec2InstanceType?: Ec2InstanceType;
  /**
   * The IP address ranges and port settings that allow inbound traffic to access game server
   * processes and other processes on this fleet. Set this parameter for managed EC2 fleets. You can
   * leave this parameter empty when creating the fleet, but you must call
   * https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateFleetPortSettings to set it
   * before players can connect to game sessions. As a best practice, we recommend opening ports for
   * remote access only when you need them and closing them when you're finished. For Amazon
   * GameLift Servers Realtime fleets, Amazon GameLift Servers automati
   */
  ec2InboundPermissions?: IpPermission[];
  /**
   * The status of termination protection for active game sessions on the fleet. By default, this
   * property is set to NoProtection. You can also set game session protection for an individual
   * game session by calling UpdateGameSession. NoProtection - Game sessions can be terminated
   * during active gameplay as a result of a scale-down event. FullProtection - Game sessions in
   * ACTIVE status cannot be terminated during a scale-down event.
   */
  newGameSessionProtectionPolicy?: NewGameSessionProtectionPolicy;
  runtimeConfiguration?: RuntimeConfiguration;
  resourceCreationLimitPolicy?: ResourceCreationLimitPolicy;
  /**
   * The name of an Amazon Web Services CloudWatch metric group to add this fleet to. A metric group
   * is used to aggregate the metrics for multiple fleets. You can specify an existing metric group
   * name or set a new name to create a new metric group. A fleet can be included in only one metric
   * group at a time.
   */
  metricGroups?: string[];
  /**
   * Used when peering your Amazon GameLift Servers fleet with a VPC, the unique identifier for the
   * Amazon Web Services account that owns the VPC. You can find your account ID in the Amazon Web
   * Services Management Console under account settings.
   */
  peerVpcAwsAccountId?: string;
  /**
   * A unique identifier for a VPC with resources to be accessed by your Amazon GameLift Servers
   * fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the VPC
   * Dashboard in the Amazon Web Services Management Console. Learn more about VPC peering in VPC
   * Peering with Amazon GameLift Servers Fleets.
   */
  peerVpcId?: string;
  /**
   * Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property
   * is set to ON_DEMAND. Learn more about when to use On-Demand versus Spot Instances. This fleet
   * property can't be changed after the fleet is created.
   */
  fleetType?: FleetType;
  /**
   * A unique identifier for an IAM role that manages access to your Amazon Web Services services.
   * With an instance role ARN set, any application that runs on an instance in this fleet can
   * assume the role, including install scripts, server processes, and daemons (background
   * processes). Create a role or look up a role's ARN by using the IAM dashboard in the Amazon Web
   * Services Management Console. Learn more about using on-box credentials for your game servers at
   * Access external resources from a game server. This fleet property can't be changed after the
   * fleet is created.
   */
  instanceRoleArn?: string;
  certificateConfiguration?: CertificateConfiguration;
  /**
   * A set of remote locations to deploy additional instances to and manage as a multi-location
   * fleet. Use this parameter when creating a fleet in Amazon Web Services Regions that support
   * multiple locations. You can add any Amazon Web Services Region or Local Zone that's supported
   * by Amazon GameLift Servers. Provide a list of one or more Amazon Web Services Region codes,
   * such as us-west-2, or Local Zone names. When using this parameter, Amazon GameLift Servers
   * requires you to include your home location in the request. For a list of supported Regions and
   * Local Zones, see Amazon GameLift Servers serv
   */
  locations?: LocationConfiguration[];
  /**
   * A list of labels to assign to the new fleet resource. Tags are developer-defined key-value
   * pairs. Tagging Amazon Web Services resources is useful for resource management, access
   * management and cost allocation. For more information, see Tagging Amazon Web Services Resources
   * in the Amazon Web Services General Reference.
   */
  tags?: Tag[];
  /**
   * The type of compute resource used to host your game servers. EC2 – The game server build is
   * deployed to Amazon EC2 instances for cloud hosting. This is the default setting. ANYWHERE –
   * Game servers and supporting software are deployed to compute resources that you provide and
   * manage. With this compute type, you can also set the AnywhereConfiguration parameter.
   */
  computeType?: ComputeType;
  anywhereConfiguration?: AnywhereConfiguration;
  /**
   * Prompts Amazon GameLift Servers to generate a shared credentials file for the IAM role that's
   * defined in InstanceRoleArn. The shared credentials file is stored on each fleet instance and
   * refreshed as needed. Use shared credentials for applications that are deployed along with the
   * game server executable, if the game server is integrated with server SDK version 5.x. For more
   * information about using shared credentials, see Communicate with other Amazon Web Services
   * resources from your fleets.
   */
  instanceRoleCredentialsProvider?: InstanceRoleCredentialsProvider;
  /**
   * Configures player gateway for your fleet. Player gateway provides benefits such as DDoS
   * protection by rate limiting and validating traffic before it reaches game servers, hiding game
   * server IP addresses from players, and providing updated endpoints when relay endpoints become
   * unhealthy. Note, player gateway is only available for fleets using server SDK 5.x or later game
   * server builds. How it works: When enabled, game clients connect to relay endpoints instead of
   * to your game servers. Player gateway validates player gateway tokens and routes traffic to the
   * appropriate game server. Your game bac
   */
  playerGatewayMode?: PlayerGatewayMode;
  playerGatewayConfiguration?: PlayerGatewayConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetInputSchema: Schema<CreateFleetInput> = s.object<CreateFleetInput>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    buildId: s.optional(s.string()),
    scriptId: s.optional(s.string()),
    serverLaunchPath: s.optional(s.string()),
    serverLaunchParameters: s.optional(s.string()),
    logPaths: s.optional(s.array(s.string())),
    ec2InstanceType: s.optional(s.lazy(() => ec2InstanceTypeSchema)),
    ec2InboundPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
    newGameSessionProtectionPolicy: s.optional(s.lazy(() => newGameSessionProtectionPolicySchema)),
    runtimeConfiguration: s.optional(s.lazy(() => runtimeConfigurationSchema)),
    resourceCreationLimitPolicy: s.optional(s.lazy(() => resourceCreationLimitPolicySchema)),
    metricGroups: s.optional(s.array(s.string())),
    peerVpcAwsAccountId: s.optional(s.string()),
    peerVpcId: s.optional(s.string()),
    fleetType: s.optional(s.lazy(() => fleetTypeSchema)),
    instanceRoleArn: s.optional(s.string()),
    certificateConfiguration: s.optional(s.lazy(() => certificateConfigurationSchema)),
    locations: s.optional(s.array(s.lazy(() => locationConfigurationSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    computeType: s.optional(s.lazy(() => computeTypeSchema)),
    anywhereConfiguration: s.optional(s.lazy(() => anywhereConfigurationSchema)),
    instanceRoleCredentialsProvider: s.optional(s.lazy(() => instanceRoleCredentialsProviderSchema)),
    playerGatewayMode: s.optional(s.lazy(() => playerGatewayModeSchema)),
    playerGatewayConfiguration: s.optional(s.lazy(() => playerGatewayConfigurationSchema)),
    _keysMap: {
      name: "Name",
      description: "Description",
      buildId: "BuildId",
      scriptId: "ScriptId",
      serverLaunchPath: "ServerLaunchPath",
      serverLaunchParameters: "ServerLaunchParameters",
      logPaths: "LogPaths",
      ec2InstanceType: "EC2InstanceType",
      ec2InboundPermissions: "EC2InboundPermissions",
      newGameSessionProtectionPolicy: "NewGameSessionProtectionPolicy",
      runtimeConfiguration: "RuntimeConfiguration",
      resourceCreationLimitPolicy: "ResourceCreationLimitPolicy",
      metricGroups: "MetricGroups",
      peerVpcAwsAccountId: "PeerVpcAwsAccountId",
      peerVpcId: "PeerVpcId",
      fleetType: "FleetType",
      instanceRoleArn: "InstanceRoleArn",
      certificateConfiguration: "CertificateConfiguration",
      locations: "Locations",
      tags: "Tags",
      computeType: "ComputeType",
      anywhereConfiguration: "AnywhereConfiguration",
      instanceRoleCredentialsProvider: "InstanceRoleCredentialsProvider",
      playerGatewayMode: "PlayerGatewayMode",
      playerGatewayConfiguration: "PlayerGatewayConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
