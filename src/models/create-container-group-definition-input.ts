import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerGroupTypeCreateContainerGroupDefinitionInputSchema,
  type ContainerGroupTypeCreateContainerGroupDefinitionInput,
} from "./container-group-type-create-container-group-definition-input.js";
import {
  gameServerContainerDefinitionInputSchema,
  type GameServerContainerDefinitionInput,
} from "./game-server-container-definition-input.js";
import {
  supportContainerDefinitionInputSchema,
  type SupportContainerDefinitionInput,
} from "./support-container-definition-input.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateContainerGroupDefinitionInput = {
  /**
   * A descriptive identifier for the container group definition. The name value must be unique in
   * an Amazon Web Services Region.
   */
  name: string;
  /**
   * The type of container group being defined. Container group type determines how Amazon GameLift
   * Servers deploys the container group on each fleet instance. Default value: GAME_SERVER
   */
  containerGroupType?: ContainerGroupTypeCreateContainerGroupDefinitionInput;
  /**
   * The maximum amount of memory (in MiB) to allocate to the container group. All containers in the
   * group share this memory. If you specify memory limits for an individual container, the total
   * value must be greater than any individual container's memory limit. Default value: 1024
   */
  totalMemoryLimitMebibytes: number;
  /**
   * The maximum amount of vCPU units to allocate to the container group (1 vCPU is equal to 1024
   * CPU units). All containers in the group share these resources. If you set vCPU reservations for
   * individual containers, the total value must be equal to or greater than the sum of the Vcpu
   * values for all containers in the group. This property is required for a per-instance container
   * group. For a game server container group, Amazon GameLift Servers requires either a total vCPU
   * limit or a Vcpu value for the game server container. If you set a total vCPU limit for a game
   * server container group, Amazon Game
   */
  totalVcpuLimit?: number;
  gameServerContainerDefinition?: GameServerContainerDefinitionInput;
  /**
   * One or more definition for support containers in this group. You can define a support container
   * in any type of container group. You can pass in your container definitions as a JSON file.
   */
  supportContainerDefinitions?: SupportContainerDefinitionInput[];
  /**
   * The platform that all containers in the group use. Containers in a group must run on the same
   * operating system. Default value: AMAZON_LINUX_2023 Amazon Linux 2 (AL2) will reach end of
   * support on 6/30/2026. See more details in the Amazon Linux 2 FAQs. For game servers that are
   * hosted on AL2 and use server SDK version 4.x for Amazon GameLift Servers, first update the game
   * server build to server SDK 5.x, and then deploy to AL2023 instances. See Migrate to server SDK
   * version 5.
   *
   * @default "AMAZON_LINUX_2023"
   */
  operatingSystem?: "AMAZON_LINUX_2023";
  /** A description for the initial version of this container group definition. */
  versionDescription?: string;
  /**
   * A list of labels to assign to the container group definition resource. Tags are
   * developer-defined key-value pairs. Tagging Amazon Web Services resources is useful for resource
   * management, access management and cost allocation. For more information, see Tagging Amazon Web
   * Services Resources in the Amazon Web Services General Reference.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContainerGroupDefinitionInputSchema: Schema<CreateContainerGroupDefinitionInput> =
  s.object<CreateContainerGroupDefinitionInput>(
    {
      name: s.string(),
      containerGroupType: s.optional(
        s.lazy(() => containerGroupTypeCreateContainerGroupDefinitionInputSchema),
      ),
      totalMemoryLimitMebibytes: s.int(),
      totalVcpuLimit: s.optional(s.float64()),
      gameServerContainerDefinition: s.optional(s.lazy(() => gameServerContainerDefinitionInputSchema)),
      supportContainerDefinitions: s.optional(s.array(s.lazy(() => supportContainerDefinitionInputSchema))),
      operatingSystem: s.defaulted(s.literal("AMAZON_LINUX_2023"), "AMAZON_LINUX_2023"),
      versionDescription: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        name: "Name",
        containerGroupType: "ContainerGroupType",
        totalMemoryLimitMebibytes: "TotalMemoryLimitMebibytes",
        totalVcpuLimit: "TotalVcpuLimit",
        gameServerContainerDefinition: "GameServerContainerDefinition",
        supportContainerDefinitions: "SupportContainerDefinitions",
        operatingSystem: "OperatingSystem",
        versionDescription: "VersionDescription",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
