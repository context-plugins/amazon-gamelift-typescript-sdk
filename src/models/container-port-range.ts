import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAmazonGameLiftContainerGroupDefinitionApiSchema,
  type ProtocolAmazonGameLiftContainerGroupDefinitionApi,
} from "./protocol-amazon-game-lift-container-group-definition-api.js";

export type ContainerPortRange = {
  /** A starting value for the range of allowed port numbers. */
  fromPort: number;
  /**
   * An ending value for the range of allowed port numbers. Port numbers are end-inclusive. This
   * value must be equal to or greater than FromPort.
   */
  toPort: number;
  /** The network protocol that these ports support. */
  protocol: ProtocolAmazonGameLiftContainerGroupDefinitionApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerPortRangeSchema: Schema<ContainerPortRange> = s.object<ContainerPortRange>(
  {
    fromPort: s.int(),
    toPort: s.int(),
    protocol: protocolAmazonGameLiftContainerGroupDefinitionApiSchema,
    _keysMap: {
      fromPort: "FromPort",
      toPort: "ToPort",
      protocol: "Protocol",
    },
  },
  { additionalProperties: s.json() },
);
