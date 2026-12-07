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

export type SupportContainerDefinitionInput = {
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
   * Flags the container as vital for the container group to function properly. If an essential
   * container fails, the entire container group restarts. At least one support container in a
   * per-instance container group must be essential. When flagging a container as essential, also
   * configure a health check so that the container can signal that it's healthy.
   */
  essential?: boolean;
  healthCheck?: ContainerHealthCheck;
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
  /**
   * A specified amount of memory (in MiB) to reserve for this container. If you don't specify a
   * container-specific memory limit, the container shares the container group's total memory
   * allocation. Related data type: ContainerGroupDefinition TotalMemoryLimitMebibytes
   */
  memoryHardLimitMebibytes?: number;
  portConfiguration?: ContainerPortConfiguration;
  /**
   * The number of vCPU units to reserve for this container. The container can use more resources
   * when needed, if available. If you don't reserve vCPU units for this container, it shares the
   * container group's total vCPU limit. Related data type: ContainerGroupDefinition TotalVcpuLimit
   */
  vcpu?: number;
  linuxCapabilities?: LinuxCapabilities;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportContainerDefinitionInputSchema: Schema<SupportContainerDefinitionInput> =
  s.object<SupportContainerDefinitionInput>(
    {
      containerName: s.string(),
      dependsOn: s.optional(s.array(s.lazy(() => containerDependencySchema))),
      mountPoints: s.optional(s.array(s.lazy(() => containerMountPointSchema))),
      environmentOverride: s.optional(s.array(s.lazy(() => containerEnvironmentSchema))),
      essential: s.optional(s.boolean()),
      healthCheck: s.optional(s.lazy(() => containerHealthCheckSchema)),
      imageUri: s.string(),
      memoryHardLimitMebibytes: s.optional(s.int()),
      portConfiguration: s.optional(s.lazy(() => containerPortConfigurationSchema)),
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
        vcpu: "Vcpu",
        linuxCapabilities: "LinuxCapabilities",
      },
    },
    { additionalProperties: s.json() },
  );
