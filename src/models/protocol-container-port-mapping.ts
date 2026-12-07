import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The network protocol for the port mapping. Valid values are TCP or UDP. */
export const ProtocolContainerPortMapping = {
  Tcp: "TCP",
  Udp: "UDP",
} as const;
export type ProtocolContainerPortMapping =
  | (typeof ProtocolContainerPortMapping)[keyof typeof ProtocolContainerPortMapping]
  | (string & {});

export const protocolContainerPortMappingSchema: EnumSchema<ProtocolContainerPortMapping> =
  s.enumOf<ProtocolContainerPortMapping>(ProtocolContainerPortMapping);
