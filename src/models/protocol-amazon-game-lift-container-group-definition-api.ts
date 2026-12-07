import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The network protocol that these ports support. */
export const ProtocolAmazonGameLiftContainerGroupDefinitionApi = {
  Tcp: "TCP",
  Udp: "UDP",
} as const;
export type ProtocolAmazonGameLiftContainerGroupDefinitionApi =
  | (typeof ProtocolAmazonGameLiftContainerGroupDefinitionApi)[keyof typeof ProtocolAmazonGameLiftContainerGroupDefinitionApi]
  | (string & {});

export const protocolAmazonGameLiftContainerGroupDefinitionApiSchema: EnumSchema<ProtocolAmazonGameLiftContainerGroupDefinitionApi> =
  s.enumOf<ProtocolAmazonGameLiftContainerGroupDefinitionApi>(
    ProtocolAmazonGameLiftContainerGroupDefinitionApi,
  );
