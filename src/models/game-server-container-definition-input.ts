import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerDependencySchema, type ContainerDependency } from "./container-dependency.js";
import { containerEnvironmentSchema, type ContainerEnvironment } from "./container-environment.js";
import { containerMountPointSchema, type ContainerMountPoint } from "./container-mount-point.js";
import {
  containerPortConfigurationSchema,
  type ContainerPortConfiguration,
} from "./container-port-configuration.js";
import { linuxCapabilitiesSchema, type LinuxCapabilities } from "./linux-capabilities.js";

export type GameServerContainerDefinitionInput = {
  /** A string that uniquely identifies the container definition within a container group. */
  containerName: string;
  /**
   * Establishes dependencies between this container and the status of other containers in the same
   * container group. A container can have dependencies on multiple different containers. You can
   * use dependencies to establish a startup/shutdown sequence across the container group. For
   * example, you might specify that ContainerB has a START dependency on ContainerA. This
   * dependency means that ContainerB can't start until after ContainerA has started. This
   * dependency is reversed on shutdown, which means that ContainerB must shut down before
   * ContainerA can shut down.
   */
  dependsOn?: ContainerDependency[];
  /**
   * A mount point that binds a path inside the container to a file or directory on the host system
   * and lets it access the file or directory.
   */
  mountPoints?: ContainerMountPoint[];
  /**
   * A set of environment variables to pass to the container on startup. See the
   * ContainerDefinition::environment parameter in the Amazon Elastic Container Service API
   * Reference.
   */
  environmentOverride?: ContainerEnvironment[];
  /**
   * The location of the container image to deploy to a container fleet. Provide an image in an
   * Amazon Elastic Container Registry public or private repository. The repository must be in the
   * same Amazon Web Services account and Amazon Web Services Region where you're creating the
   * container group definition. For limits on image size, see Amazon GameLift Servers endpoints and
   * quotas. You can use any of the following image URI formats: Image ID only: [AWS
   * account].dkr.ecr.[AWS region].amazonaws.com/[repository ID] Image ID and digest: [AWS
   * account].dkr.ecr.[AWS region].amazonaws.com/[repository ID]@[di
   */
  imageUri: string;
  portConfiguration: ContainerPortConfiguration;
  /**
   * The Amazon GameLift Servers server SDK version that the game server is integrated with. Only
   * game servers using 5.2.0 or higher are compatible with container fleets.
   */
  serverSdkVersion: string;
  linuxCapabilities?: LinuxCapabilities;
  /**
   * The number of vCPU units reserved for the game server container. The container can use more
   * vCPU when it's available, up to the container group's total vCPU limit if one is set. If the
   * container group has a total vCPU limit and the request doesn't set this value, Amazon GameLift
   * Servers calculates the game server container's vCPU as the total vCPU limit minus the sum of
   * the vCPU units reserved for the group's support containers. A game server container group needs
   * either a total vCPU limit or this value. If the container group doesn't have a total vCPU
   * limit, the group's containers can use up
   */
  vcpu?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameServerContainerDefinitionInputSchema: Schema<GameServerContainerDefinitionInput> =
  s.object<GameServerContainerDefinitionInput>(
    {
      containerName: s.string(),
      dependsOn: s.optional(s.array(s.lazy(() => containerDependencySchema))),
      mountPoints: s.optional(s.array(s.lazy(() => containerMountPointSchema))),
      environmentOverride: s.optional(s.array(s.lazy(() => containerEnvironmentSchema))),
      imageUri: s.string(),
      portConfiguration: containerPortConfigurationSchema,
      serverSdkVersion: s.string(),
      linuxCapabilities: s.optional(s.lazy(() => linuxCapabilitiesSchema)),
      vcpu: s.optional(s.float64()),
      _keysMap: {
        containerName: "ContainerName",
        dependsOn: "DependsOn",
        mountPoints: "MountPoints",
        environmentOverride: "EnvironmentOverride",
        imageUri: "ImageUri",
        portConfiguration: "PortConfiguration",
        serverSdkVersion: "ServerSdkVersion",
        linuxCapabilities: "LinuxCapabilities",
        vcpu: "Vcpu",
      },
    },
    { additionalProperties: s.json() },
  );
