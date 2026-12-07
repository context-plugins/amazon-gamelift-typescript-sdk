import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerAttribute = {
  /** The identifier for a container that's running in a compute. */
  containerName?: string;
  /**
   * The runtime ID for the container that's running in a compute. This value is unique within the
   * compute.
   */
  containerRuntimeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerAttributeSchema: Schema<ContainerAttribute> = s.object<ContainerAttribute>(
  {
    containerName: s.optional(s.string()),
    containerRuntimeId: s.optional(s.string()),
    _keysMap: {
      containerName: "ContainerName",
      containerRuntimeId: "ContainerRuntimeId",
    },
  },
  { additionalProperties: s.json() },
);
