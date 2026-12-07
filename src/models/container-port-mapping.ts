import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolContainerPortMappingSchema,
  type ProtocolContainerPortMapping,
} from "./protocol-container-port-mapping.js";

export type ContainerPortMapping = {
  /**
   * The port number on the container. This port is defined in the container group definition.
   * Container port numbers must be unique within a container group definition.
   */
  containerPort?: number;
  /**
   * The port number on the fleet instance that maps to the container port. Connection ports are
   * assigned by Amazon GameLift Servers when the container group is deployed to an instance.
   */
  connectionPort?: number;
  /** The network protocol for the port mapping. Valid values are TCP or UDP. */
  protocol?: ProtocolContainerPortMapping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerPortMappingSchema: Schema<ContainerPortMapping> = s.object<ContainerPortMapping>(
  {
    containerPort: s.optional(s.int()),
    connectionPort: s.optional(s.int()),
    protocol: s.optional(s.lazy(() => protocolContainerPortMappingSchema)),
    _keysMap: {
      containerPort: "ContainerPort",
      connectionPort: "ConnectionPort",
      protocol: "Protocol",
    },
  },
  { additionalProperties: s.json() },
);
