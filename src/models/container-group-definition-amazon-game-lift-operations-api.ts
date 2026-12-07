import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerGroupTypeSchema, type ContainerGroupType } from "./container-group-type.js";
import {
  gameServerContainerDefinitionSchema,
  type GameServerContainerDefinition,
} from "./game-server-container-definition.js";
import {
  operatingSystemAmazonGameLiftContainerGroupDefinitionApiSchema,
  type OperatingSystemAmazonGameLiftContainerGroupDefinitionApi,
} from "./operating-system-amazon-game-lift-container-group-definition-api.js";
import {
  statusContainerGroupDefinitionSchema,
  type StatusContainerGroupDefinition,
} from "./status-container-group-definition.js";
import {
  supportContainerDefinitionSchema,
  type SupportContainerDefinition,
} from "./support-container-definition.js";

export type ContainerGroupDefinitionAmazonGameLiftOperationsApi = {
  /**
   * The Amazon Resource Name (ARN) that is assigned to an Amazon GameLift Servers
   * ContainerGroupDefinition resource. It uniquely identifies the resource across all Amazon Web
   * Services Regions. Format is arn:aws:gamelift:[region]::containergroupdefinition/[container
   * group definition name]:[version].
   */
  containerGroupDefinitionArn?: string;
  /**
   * A time stamp indicating when this data object was created. Format is a number expressed in Unix
   * time as milliseconds (for example "1469498468.057").
   */
  creationTime?: Date;
  /**
   * The platform that all containers in the container group definition run on. Amazon Linux 2 (AL2)
   * will reach end of support on 6/30/2026. See more details in the Amazon Linux 2 FAQs. For game
   * servers that are hosted on AL2 and use server SDK version 4.x for Amazon GameLift Servers,
   * first update the game server build to server SDK 5.x, and then deploy to AL2023 instances. See
   * Migrate to server SDK version 5.
   */
  operatingSystem?: OperatingSystemAmazonGameLiftContainerGroupDefinitionApi;
  /**
   * A descriptive identifier for the container group definition. The name value is unique in an
   * Amazon Web Services Region.
   */
  name: string;
  /**
   * The type of container group. Container group type determines how Amazon GameLift Servers
   * deploys the container group on each fleet instance.
   */
  containerGroupType?: ContainerGroupType;
  /**
   * The amount of memory (in MiB) on a fleet instance to allocate for the container group. All
   * containers in the group share these resources. You can set a limit for each container
   * definition in the group. If individual containers have limits, this total value must be greater
   * than any individual container's memory limit.
   */
  totalMemoryLimitMebibytes?: number;
  /**
   * The amount of vCPU units on a fleet instance to allocate for the container group (1 vCPU is
   * equal to 1024 CPU units). All containers in the group share these resources. You can set a vCPU
   * reservation for each container definition in the group. If individual containers have
   * reservations, this total value must be equal to or greater than the sum of the reservations for
   * each container in the group. For a game server container group, if this property is set, Amazon
   * GameLift Servers uses this value to calculate how many game server container groups fit on an
   * instance. If this property isn't set, th
   */
  totalVcpuLimit?: number;
  gameServerContainerDefinition?: GameServerContainerDefinition;
  /**
   * The set of definitions for support containers in this group. A container group definition might
   * have zero support container definitions. Support containers can be used in any type of
   * container group.
   */
  supportContainerDefinitions?: SupportContainerDefinition[];
  /**
   * Indicates the version of a particular container group definition. This number is incremented
   * automatically when you update a container group definition. You can view, update, or delete
   * individual versions or the entire container group definition.
   */
  versionNumber?: number;
  /**
   * An optional description that was provided for a container group definition update. Each version
   * can have a unique description.
   */
  versionDescription?: string;
  /**
   * Current status of the container group definition resource. Values include: COPYING -- Amazon
   * GameLift Servers is in the process of making copies of all container images that are defined in
   * the group. While in this state, the resource can't be used to create a container fleet. READY
   * -- Amazon GameLift Servers has copied the registry images for all containers that are defined
   * in the group. You can use a container group definition in this status to create a container
   * fleet. FAILED -- Amazon GameLift Servers failed to create a valid container group definition
   * resource. For more details on the caus
   */
  status?: StatusContainerGroupDefinition;
  /**
   * Additional information about a container group definition that's in FAILED status. Possible
   * reasons include: An internal issue prevented Amazon GameLift Servers from creating the
   * container group definition resource. Delete the failed resource and call
   * CreateContainerGroupDefinition again. An access-denied message means that you don't have
   * permissions to access the container image on ECR. See IAM permission examples for help setting
   * up required IAM permissions for Amazon GameLift Servers. The ImageUri value for at least one of
   * the containers in the container group definition was invalid or not
   */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerGroupDefinitionAmazonGameLiftOperationsApiSchema: Schema<ContainerGroupDefinitionAmazonGameLiftOperationsApi> =
  s.object<ContainerGroupDefinitionAmazonGameLiftOperationsApi>(
    {
      containerGroupDefinitionArn: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      operatingSystem: s.optional(
        s.lazy(() => operatingSystemAmazonGameLiftContainerGroupDefinitionApiSchema),
      ),
      name: s.string(),
      containerGroupType: s.optional(s.lazy(() => containerGroupTypeSchema)),
      totalMemoryLimitMebibytes: s.optional(s.int()),
      totalVcpuLimit: s.optional(s.float64()),
      gameServerContainerDefinition: s.optional(s.lazy(() => gameServerContainerDefinitionSchema)),
      supportContainerDefinitions: s.optional(s.array(s.lazy(() => supportContainerDefinitionSchema))),
      versionNumber: s.optional(s.int()),
      versionDescription: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusContainerGroupDefinitionSchema)),
      statusReason: s.optional(s.string()),
      _keysMap: {
        containerGroupDefinitionArn: "ContainerGroupDefinitionArn",
        creationTime: "CreationTime",
        operatingSystem: "OperatingSystem",
        name: "Name",
        containerGroupType: "ContainerGroupType",
        totalMemoryLimitMebibytes: "TotalMemoryLimitMebibytes",
        totalVcpuLimit: "TotalVcpuLimit",
        gameServerContainerDefinition: "GameServerContainerDefinition",
        supportContainerDefinitions: "SupportContainerDefinitions",
        versionNumber: "VersionNumber",
        versionDescription: "VersionDescription",
        status: "Status",
        statusReason: "StatusReason",
      },
    },
    { additionalProperties: s.json() },
  );
