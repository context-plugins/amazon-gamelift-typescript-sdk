import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anywhereConfigurationSchema, type AnywhereConfiguration } from "./anywhere-configuration.js";
import {
  certificateConfigurationSchema,
  type CertificateConfiguration,
} from "./certificate-configuration.js";
import {
  computeTypeFleetAttributesSchema,
  type ComputeTypeFleetAttributes,
} from "./compute-type-fleet-attributes.js";
import {
  fleetTypeFleetAttributesSchema,
  type FleetTypeFleetAttributes,
} from "./fleet-type-fleet-attributes.js";
import {
  instanceRoleCredentialsProviderFleetAttributesSchema,
  type InstanceRoleCredentialsProviderFleetAttributes,
} from "./instance-role-credentials-provider-fleet-attributes.js";
import { instanceTypeSchema, type InstanceType } from "./instance-type.js";
import {
  newGameSessionProtectionPolicyFleetAttributesSchema,
  type NewGameSessionProtectionPolicyFleetAttributes,
} from "./new-game-session-protection-policy-fleet-attributes.js";
import {
  operatingSystemFleetAttributesSchema,
  type OperatingSystemFleetAttributes,
} from "./operating-system-fleet-attributes.js";
import {
  playerGatewayConfigurationSchema,
  type PlayerGatewayConfiguration,
} from "./player-gateway-configuration.js";
import {
  playerGatewayModeFleetAttributesSchema,
  type PlayerGatewayModeFleetAttributes,
} from "./player-gateway-mode-fleet-attributes.js";
import {
  resourceCreationLimitPolicySchema,
  type ResourceCreationLimitPolicy,
} from "./resource-creation-limit-policy.js";
import { statusFleetAttributesSchema, type StatusFleetAttributes } from "./status-fleet-attributes.js";
import { stoppedActionSchema, type StoppedAction } from "./stopped-action.js";

export type FleetAttributes = {
  /** A unique identifier for the fleet. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912. In a GameLift fleet ARN,
   * the resource ID matches the FleetId value.
   */
  fleetArn?: string;
  /**
   * Indicates whether the fleet uses On-Demand or Spot instances. For more information, see
   * On-Demand versus Spot Instances. This fleet property can't be changed after the fleet is
   * created.
   */
  fleetType?: FleetTypeFleetAttributes;
  /**
   * The Amazon EC2 instance type that the fleet uses. Instance type determines the computing
   * resources of each instance in the fleet, including CPU, memory, storage, and networking
   * capacity. See Amazon Elastic Compute Cloud Instance Types for detailed descriptions. This
   * attribute is used with fleets where ComputeType is EC2.
   */
  instanceType?: InstanceType;
  /** A human-readable description of the fleet. */
  description?: string;
  /** A descriptive label that is associated with a fleet. Fleet names do not need to be unique. */
  name?: string;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /**
   * A time stamp indicating when this data object was terminated. Format is a number expressed in
   * Unix time as milliseconds (for example "1469498468.057").
   */
  terminationTime?: Date;
  /**
   * Current status of the fleet. Possible fleet statuses include the following: NEW -- A new fleet
   * resource has been defined and Amazon GameLift Servers has started creating the fleet. Desired
   * instances is set to 1. DOWNLOADING/VALIDATING/BUILDING -- Amazon GameLift Servers is
   * downloading the game server build, running install scripts, and then validating the build
   * files. When complete, Amazon GameLift Servers launches a fleet instance. ACTIVATING -- Amazon
   * GameLift Servers is launching a game server process and testing its connectivity with the
   * Amazon GameLift Servers service. ACTIVE -- The fleet
   */
  status?: StatusFleetAttributes;
  /**
   * A unique identifier for the build resource that is deployed on instances in this fleet. This
   * attribute is used with fleets where ComputeType is "EC2".
   */
  buildId?: string;
  /**
   * The Amazon Resource Name (ARN) associated with the Amazon GameLift Servers build resource that
   * is deployed on instances in this fleet. In a GameLift build ARN, the resource ID matches the
   * BuildId value. This attribute is used with fleets where ComputeType is "EC2".
   */
  buildArn?: string;
  /**
   * A unique identifier for the Realtime script resource that is deployed on instances in this
   * fleet. This attribute is used with fleets where ComputeType is "EC2".
   */
  scriptId?: string;
  /**
   * The Amazon Resource Name (ARN) associated with the GameLift script resource that is deployed on
   * instances in this fleet. In a GameLift script ARN, the resource ID matches the ScriptId value.
   */
  scriptArn?: string;
  /**
   * This parameter is no longer used. Server launch paths are now defined using the fleet's
   * RuntimeConfiguration. Requests that use this parameter continue to be valid.
   */
  serverLaunchPath?: string;
  /**
   * This parameter is no longer used. Server launch parameters are now defined using the fleet's
   * runtime configuration. Requests that use this parameter continue to be valid.
   */
  serverLaunchParameters?: string;
  /**
   * This parameter is no longer used. Game session log paths are now defined using the Amazon
   * GameLift Servers server API ProcessReady() logParameters. See more information in the Server
   * API Reference.
   */
  logPaths?: string[];
  /**
   * The type of game session protection to set on all new instances that are started in the fleet.
   * This attribute is used with fleets where ComputeType is EC2. NoProtection -- The game session
   * can be terminated during a scale-down event. FullProtection -- If the game session is in an
   * ACTIVE status, it cannot be terminated during a scale-down event.
   */
  newGameSessionProtectionPolicy?: NewGameSessionProtectionPolicyFleetAttributes;
  /**
   * The operating system of the fleet's computing resources. A fleet's operating system is
   * determined by the OS of the build or script that is deployed on this fleet. This attribute is
   * used with fleets where ComputeType is EC2. Amazon Linux 2 (AL2) will reach end of support on
   * 6/30/2026. See more details in the Amazon Linux 2 FAQs. For game servers that are hosted on AL2
   * and use server SDK version 4.x for Amazon GameLift Servers, first update the game server build
   * to server SDK 5.x, and then deploy to AL2023 instances. See Migrate to server SDK version 5.
   */
  operatingSystem?: OperatingSystemFleetAttributes;
  resourceCreationLimitPolicy?: ResourceCreationLimitPolicy;
  /**
   * Name of a metric group that metrics for this fleet are added to. In Amazon CloudWatch, you can
   * view aggregated metrics for fleets that are in a metric group. A fleet can be included in only
   * one metric group at a time. This attribute is used with fleets where ComputeType is EC2.
   */
  metricGroups?: string[];
  /**
   * A list of fleet activity that has been suspended using StopFleetActions. This includes fleet
   * auto-scaling. This attribute is used with fleets where ComputeType is EC2.
   */
  stoppedActions?: StoppedAction[];
  /**
   * A unique identifier for an IAM role that manages access to your Amazon Web Services services.
   * With an instance role ARN set, any application that runs on an instance in this fleet can
   * assume the role, including install scripts, server processes, and daemons (background
   * processes). Create a role or look up a role's ARN by using the IAM dashboard in the Amazon Web
   * Services Management Console. Learn more about using on-box credentials for your game servers at
   * Access external resources from a game server. This attribute is used with fleets where
   * ComputeType is EC2.
   */
  instanceRoleArn?: string;
  certificateConfiguration?: CertificateConfiguration;
  /**
   * The type of compute resource used to host your game servers. You can use your own compute
   * resources with Amazon GameLift Servers Anywhere or use Amazon EC2 instances with managed Amazon
   * GameLift Servers.
   */
  computeType?: ComputeTypeFleetAttributes;
  anywhereConfiguration?: AnywhereConfiguration;
  /**
   * Indicates that fleet instances maintain a shared credentials file for the IAM role defined in
   * InstanceRoleArn. Shared credentials allow applications that are deployed with the game server
   * executable to communicate with other Amazon Web Services resources. This property is used only
   * when the game server is integrated with the server SDK version 5.x. For more information about
   * using shared credentials, see Communicate with other Amazon Web Services resources from your
   * fleets. This attribute is used with fleets where ComputeType is EC2.
   */
  instanceRoleCredentialsProvider?: InstanceRoleCredentialsProviderFleetAttributes;
  /**
   * Indicates whether player gateway is enabled for this fleet. Player gateway provides benefits
   * such as DDoS protection with negligible impact to latency. If ENABLED or REQUIRED, game clients
   * can use player gateway to connect with the game server. If DISABLED, game clients cannot use
   * player gateway. Instead, they have to directly connect to the game server.
   */
  playerGatewayMode?: PlayerGatewayModeFleetAttributes;
  playerGatewayConfiguration?: PlayerGatewayConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetAttributesSchema: Schema<FleetAttributes> = s.object<FleetAttributes>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    fleetType: s.optional(s.lazy(() => fleetTypeFleetAttributesSchema)),
    instanceType: s.optional(s.lazy(() => instanceTypeSchema)),
    description: s.optional(s.string()),
    name: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    terminationTime: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusFleetAttributesSchema)),
    buildId: s.optional(s.string()),
    buildArn: s.optional(s.string()),
    scriptId: s.optional(s.string()),
    scriptArn: s.optional(s.string()),
    serverLaunchPath: s.optional(s.string()),
    serverLaunchParameters: s.optional(s.string()),
    logPaths: s.optional(s.array(s.string())),
    newGameSessionProtectionPolicy: s.optional(
      s.lazy(() => newGameSessionProtectionPolicyFleetAttributesSchema),
    ),
    operatingSystem: s.optional(s.lazy(() => operatingSystemFleetAttributesSchema)),
    resourceCreationLimitPolicy: s.optional(s.lazy(() => resourceCreationLimitPolicySchema)),
    metricGroups: s.optional(s.array(s.string())),
    stoppedActions: s.optional(s.array(s.lazy(() => stoppedActionSchema))),
    instanceRoleArn: s.optional(s.string()),
    certificateConfiguration: s.optional(s.lazy(() => certificateConfigurationSchema)),
    computeType: s.optional(s.lazy(() => computeTypeFleetAttributesSchema)),
    anywhereConfiguration: s.optional(s.lazy(() => anywhereConfigurationSchema)),
    instanceRoleCredentialsProvider: s.optional(
      s.lazy(() => instanceRoleCredentialsProviderFleetAttributesSchema),
    ),
    playerGatewayMode: s.optional(s.lazy(() => playerGatewayModeFleetAttributesSchema)),
    playerGatewayConfiguration: s.optional(s.lazy(() => playerGatewayConfigurationSchema)),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      fleetType: "FleetType",
      instanceType: "InstanceType",
      description: "Description",
      name: "Name",
      creationTime: "CreationTime",
      terminationTime: "TerminationTime",
      status: "Status",
      buildId: "BuildId",
      buildArn: "BuildArn",
      scriptId: "ScriptId",
      scriptArn: "ScriptArn",
      serverLaunchPath: "ServerLaunchPath",
      serverLaunchParameters: "ServerLaunchParameters",
      logPaths: "LogPaths",
      newGameSessionProtectionPolicy: "NewGameSessionProtectionPolicy",
      operatingSystem: "OperatingSystem",
      resourceCreationLimitPolicy: "ResourceCreationLimitPolicy",
      metricGroups: "MetricGroups",
      stoppedActions: "StoppedActions",
      instanceRoleArn: "InstanceRoleArn",
      certificateConfiguration: "CertificateConfiguration",
      computeType: "ComputeType",
      anywhereConfiguration: "AnywhereConfiguration",
      instanceRoleCredentialsProvider: "InstanceRoleCredentialsProvider",
      playerGatewayMode: "PlayerGatewayMode",
      playerGatewayConfiguration: "PlayerGatewayConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
