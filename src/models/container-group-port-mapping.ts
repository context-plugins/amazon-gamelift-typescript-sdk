import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerPortMappingSchema, type ContainerPortMapping } from "./container-port-mapping.js";

export type ContainerGroupPortMapping = {
  /** The name of the container, as defined in the container group definition. */
  containerName?: string;
  /**
   * The runtime ID for the container that's running in a compute. This value is unique within the
   * compute.
   */
  containerRuntimeId?: string;
  /** A list of ContainerPortMapping objects that describe the port mappings for this container. */
  containerPortMappings?: ContainerPortMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerGroupPortMappingSchema: Schema<ContainerGroupPortMapping> =
  s.object<ContainerGroupPortMapping>(
    {
      containerName: s.optional(s.string()),
      containerRuntimeId: s.optional(s.string()),
      containerPortMappings: s.optional(s.array(s.lazy(() => containerPortMappingSchema))),
      _keysMap: {
        containerName: "ContainerName",
        containerRuntimeId: "ContainerRuntimeId",
        containerPortMappings: "ContainerPortMappings",
      },
    },
    { additionalProperties: s.json() },
  );
