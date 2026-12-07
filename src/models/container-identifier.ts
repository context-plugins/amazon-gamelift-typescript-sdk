import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerIdentifier = {
  /** The identifier for a container that's running in a compute. */
  containerName?: string;
  /**
   * The runtime ID for the container that's running in a compute. This value is unique within the
   * compute. It is returned as a ContainerAttribute value in a Compute object.
   */
  containerRuntimeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerIdentifierSchema: Schema<ContainerIdentifier> = s.object<ContainerIdentifier>(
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
