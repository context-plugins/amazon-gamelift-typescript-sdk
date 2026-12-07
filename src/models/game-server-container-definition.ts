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

export type GameServerContainerDefinition = {
  /**
   * The container definition identifier. Container names are unique within a container group
   * definition.
   */
  containerName?: string;
  /**
   * Indicates that the container relies on the status of other containers in the same container
   * group during startup and shutdown sequences. A container might have dependencies on multiple
   * containers.
   */
  dependsOn?: ContainerDependency[];
  /**
   * A mount point that binds a path inside the container to a file or directory on the host system
   * and lets it access the file or directory.
   */
  mountPoints?: ContainerMountPoint[];
  /**
   * A set of environment variables that's passed to the container on startup. See the
   * ContainerDefinition::environment parameter in the Amazon Elastic Container Service API
   * Reference.
   */
  environmentOverride?: ContainerEnvironment[];
  /**
   * The URI to the image that Amazon GameLift Servers uses when deploying this container to a
   * container fleet. For a more specific identifier, see ResolvedImageDigest.
   */
  imageUri?: string;
  portConfiguration?: ContainerPortConfiguration;
  /**
   * A unique and immutable identifier for the container image. The digest is a SHA 256 hash of the
   * container image manifest.
   */
  resolvedImageDigest?: string;
  /**
   * The Amazon GameLift Servers server SDK version that the game server is integrated with. Only
   * game servers using 5.2.0 or higher are compatible with container fleets.
   */
  serverSdkVersion?: string;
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

export const gameServerContainerDefinitionSchema: Schema<GameServerContainerDefinition> =
  s.object<GameServerContainerDefinition>(
    {
      containerName: s.optional(s.string()),
      dependsOn: s.optional(s.array(s.lazy(() => containerDependencySchema))),
      mountPoints: s.optional(s.array(s.lazy(() => containerMountPointSchema))),
      environmentOverride: s.optional(s.array(s.lazy(() => containerEnvironmentSchema))),
      imageUri: s.optional(s.string()),
      portConfiguration: s.optional(s.lazy(() => containerPortConfigurationSchema)),
      resolvedImageDigest: s.optional(s.string()),
      serverSdkVersion: s.optional(s.string()),
      linuxCapabilities: s.optional(s.lazy(() => linuxCapabilitiesSchema)),
      vcpu: s.optional(s.float64()),
      _keysMap: {
        containerName: "ContainerName",
        dependsOn: "DependsOn",
        mountPoints: "MountPoints",
        environmentOverride: "EnvironmentOverride",
        imageUri: "ImageUri",
        portConfiguration: "PortConfiguration",
        resolvedImageDigest: "ResolvedImageDigest",
        serverSdkVersion: "ServerSdkVersion",
        linuxCapabilities: "LinuxCapabilities",
        vcpu: "Vcpu",
      },
    },
    { additionalProperties: s.json() },
  );
