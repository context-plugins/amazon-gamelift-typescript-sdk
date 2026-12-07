import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameServerContainerDefinitionInputSchema,
  type GameServerContainerDefinitionInput,
} from "./game-server-container-definition-input.js";
import {
  operatingSystemUpdateContainerGroupDefinitionInputSchema,
  type OperatingSystemUpdateContainerGroupDefinitionInput,
} from "./operating-system-update-container-group-definition-input.js";
import {
  removeAttributeAmazonGameLiftContainerGroupDefinitionApiSchema,
  type RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi,
} from "./remove-attribute-amazon-game-lift-container-group-definition-api.js";
import {
  supportContainerDefinitionInputSchema,
  type SupportContainerDefinitionInput,
} from "./support-container-definition-input.js";

export type UpdateContainerGroupDefinitionInput = {
  /**
   * A descriptive identifier for the container group definition. The name value must be unique in
   * an Amazon Web Services Region.
   */
  name: string;
  gameServerContainerDefinition?: GameServerContainerDefinitionInput;
  /**
   * One or more definitions for support containers in this group. You can define a support
   * container in any type of container group. You can pass in your container definitions as a JSON
   * file.
   */
  supportContainerDefinitions?: SupportContainerDefinitionInput[];
  /**
   * The maximum amount of memory (in MiB) to allocate to the container group. All containers in the
   * group share this memory. If you specify memory limits for an individual container, the total
   * value must be greater than any individual container's memory limit.
   */
  totalMemoryLimitMebibytes?: number;
  /**
   * The maximum amount of vCPU units to allocate to the container group (1 vCPU is equal to 1024
   * CPU units). All containers in the group share these resources. If you set vCPU reservations for
   * individual containers, the total value must be equal to or greater than the sum of the Vcpu
   * values for all containers in the group. For a game server container group, Amazon GameLift
   * Servers requires either a total vCPU limit or a Vcpu value for the game server container. If
   * the container group has a total vCPU limit, Amazon GameLift Servers uses this value to
   * calculate how many game server container groups
   */
  totalVcpuLimit?: number;
  /** A description for this update to the container group definition. */
  versionDescription?: string;
  /**
   * The container group definition version to update. The new version starts with values from the
   * source version, and then updates values included in this request.
   */
  sourceVersionNumber?: number;
  /**
   * The platform that all containers in the group use. Containers in a group must run on the same
   * operating system. Amazon Linux 2 (AL2) will reach end of support on 6/30/2026. See more details
   * in the Amazon Linux 2 FAQs. For game servers that are hosted on AL2 and use server SDK version
   * 4.x for Amazon GameLift Servers, first update the game server build to server SDK 5.x, and then
   * deploy to AL2023 instances. See Migrate to server SDK version 5.
   */
  operatingSystem?: OperatingSystemUpdateContainerGroupDefinitionInput;
  /**
   * If set, this update removes the container group's total vCPU limit, and the group's containers
   * can use up to the instance's available vCPU. You can't remove the total vCPU limit from a
   * per-instance container group. A game server container group needs either a total vCPU limit or
   * a Vcpu value for the game server container. You can't set TotalVcpuLimit in the same request.
   */
  removeAttributes?: RemoveAttributeAmazonGameLiftContainerGroupDefinitionApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContainerGroupDefinitionInputSchema: Schema<UpdateContainerGroupDefinitionInput> =
  s.object<UpdateContainerGroupDefinitionInput>(
    {
      name: s.string(),
      gameServerContainerDefinition: s.optional(s.lazy(() => gameServerContainerDefinitionInputSchema)),
      supportContainerDefinitions: s.optional(s.array(s.lazy(() => supportContainerDefinitionInputSchema))),
      totalMemoryLimitMebibytes: s.optional(s.int()),
      totalVcpuLimit: s.optional(s.float64()),
      versionDescription: s.optional(s.string()),
      sourceVersionNumber: s.optional(s.int()),
      operatingSystem: s.optional(s.lazy(() => operatingSystemUpdateContainerGroupDefinitionInputSchema)),
      removeAttributes: s.optional(
        s.array(s.lazy(() => removeAttributeAmazonGameLiftContainerGroupDefinitionApiSchema)),
      ),
      _keysMap: {
        name: "Name",
        gameServerContainerDefinition: "GameServerContainerDefinition",
        supportContainerDefinitions: "SupportContainerDefinitions",
        totalMemoryLimitMebibytes: "TotalMemoryLimitMebibytes",
        totalVcpuLimit: "TotalVcpuLimit",
        versionDescription: "VersionDescription",
        sourceVersionNumber: "SourceVersionNumber",
        operatingSystem: "OperatingSystem",
        removeAttributes: "RemoveAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
