import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerDependencySchema, type ContainerDependency } from "./container-dependency.js";
import { containerEnvironmentSchema, type ContainerEnvironment } from "./container-environment.js";
import { containerHealthCheckSchema, type ContainerHealthCheck } from "./container-health-check.js";
import { containerMountPointSchema, type ContainerMountPoint } from "./container-mount-point.js";
import {
  containerPortConfigurationSchema,
  type ContainerPortConfiguration,
} from "./container-port-configuration.js";
import { linuxCapabilitiesSchema, type LinuxCapabilities } from "./linux-capabilities.js";

export type SupportContainerDefinition = {
  /**
   * The container definition identifier. Container names are unique within a container group
   * definition.
   */
  containerName?: string;
  /**
   * Indicates that the container relies on the status of other containers in the same container
   * group during its startup and shutdown sequences. A container might have dependencies on
   * multiple containers.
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
   * Indicates whether the container is vital to the container group. If an essential container
   * fails, the entire container group restarts.
   */
  essential?: boolean;
  healthCheck?: ContainerHealthCheck;
  /**
   * The URI to the image that Amazon GameLift Servers deploys to a container fleet. For a more
   * specific identifier, see ResolvedImageDigest.
   */
  imageUri?: string;
  /**
   * The amount of memory that Amazon GameLift Servers makes available to the container. If memory
   * limits aren't set for an individual container, the container shares the container group's total
   * memory allocation. Related data type: ContainerGroupDefinition TotalMemoryLimitMebibytes
   */
  memoryHardLimitMebibytes?: number;
  portConfiguration?: ContainerPortConfiguration;
  /**
   * A unique and immutable identifier for the container image. The digest is a SHA 256 hash of the
   * container image manifest.
   */
  resolvedImageDigest?: string;
  /**
   * The number of vCPU units that are reserved for the container. If no resources are reserved, the
   * container shares the total vCPU limit for the container group. Related data type:
   * ContainerGroupDefinition TotalVcpuLimit
   */
  vcpu?: number;
  linuxCapabilities?: LinuxCapabilities;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportContainerDefinitionSchema: Schema<SupportContainerDefinition> =
  s.object<SupportContainerDefinition>(
    {
      containerName: s.optional(s.string()),
      dependsOn: s.optional(s.array(s.lazy(() => containerDependencySchema))),
      mountPoints: s.optional(s.array(s.lazy(() => containerMountPointSchema))),
      environmentOverride: s.optional(s.array(s.lazy(() => containerEnvironmentSchema))),
      essential: s.optional(s.boolean()),
      healthCheck: s.optional(s.lazy(() => containerHealthCheckSchema)),
      imageUri: s.optional(s.string()),
      memoryHardLimitMebibytes: s.optional(s.int()),
      portConfiguration: s.optional(s.lazy(() => containerPortConfigurationSchema)),
      resolvedImageDigest: s.optional(s.string()),
      vcpu: s.optional(s.float64()),
      linuxCapabilities: s.optional(s.lazy(() => linuxCapabilitiesSchema)),
      _keysMap: {
        containerName: "ContainerName",
        dependsOn: "DependsOn",
        mountPoints: "MountPoints",
        environmentOverride: "EnvironmentOverride",
        essential: "Essential",
        healthCheck: "HealthCheck",
        imageUri: "ImageUri",
        memoryHardLimitMebibytes: "MemoryHardLimitMebibytes",
        portConfiguration: "PortConfiguration",
        resolvedImageDigest: "ResolvedImageDigest",
        vcpu: "Vcpu",
        linuxCapabilities: "LinuxCapabilities",
      },
    },
    { additionalProperties: s.json() },
  );
